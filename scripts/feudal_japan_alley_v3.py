import math
import numpy as np
import pygame

W, H = 540, 960
FPS = 60
GOLD = 2.3999632  # Ángulo áureo (~137.5°)
PETALS = 30


def generate_rose_particles(n_per_petal=730):
    """Genera puntos 3D de pétalos con ángulo áureo + tallo y hojas verdes."""
    pts = []
    cols = []

    # 1. Pétalos de la rosa (rojo/carmesí con gradiente hacia el núcleo)
    rng = np.random.default_rng(42)
    for k in range(PETALS):
        t = k / (PETALS - 1)
        a_vals = rng.uniform(-1.0, 1.0, n_per_petal)
        b_vals = rng.uniform(0.0, 0.62, n_per_petal)

        rim = 0.16 + 0.66 * (t ** 0.72)
        rho = 0.86 + (rim - 0.86) * b_vals * (1.9 - 0.75 * t)
        z = 0.02 + (1.06 - 0.52 * t) * np.sin(b_vals * math.pi / 2.0)
        ang = k * GOLD + a_vals * (1.55 - 0.7 * t)

        x = rho * np.cos(ang)
        y = rho * np.sin(ang)
        # Elevamos la corola sobre el cáliz
        z_world = z + 0.55

        # Color cálido: más oscuro en el centro, rojo vivo/coral en los bordes
        shade = np.clip(0.35 + 0.65 * (0.5 + 0.5 * b_vals) * (0.65 + 0.35 * t), 0.2, 1.0)
        c = np.stack([
            np.clip(255 * shade, 0, 255),
            np.clip(42 * (shade ** 1.6), 0, 255),
            np.clip(58 * (shade ** 1.8), 0, 255),
        ], axis=-1)

        pts.append(np.stack([x, y, z_world], axis=-1))
        cols.append(c)

    # 2. Cáliz verde bajo la rosa
    calyx_u = rng.uniform(0.0, 2.0 * math.pi, 1200)
    calyx_v = rng.uniform(0.0, 1.0, 1200)
    cx = (0.12 + 0.26 * calyx_v) * np.cos(calyx_u)
    cy = (0.12 + 0.26 * calyx_v) * np.sin(calyx_u)
    cz = 0.42 + 0.22 * (1.0 - calyx_v)
    pts.append(np.stack([cx, cy, cz], axis=-1))
    cols.append(np.tile(np.array([35, 195, 95], dtype=np.float32), (1200, 1)))

    # 3. Tallo en espiral
    stem_t = rng.uniform(0.0, 1.0, 2600)
    stem_ang = stem_t * 10.0 * math.pi
    stem_r = 0.045 + 0.015 * np.sin(stem_t * 8.0)
    sx = stem_r * np.cos(stem_ang)
    sy = stem_r * np.sin(stem_ang)
    sz = -1.25 + stem_t * 1.72
    pts.append(np.stack([sx, sy, sz], axis=-1))
    cols.append(np.tile(np.array([28, 175, 82], dtype=np.float32), (2600, 1)))

    # 4. Dos hojas laterales curvadas
    for side in (-1.0, 1.0):
        u = rng.uniform(0.0, 1.0, 1800)
        v = rng.uniform(-1.0, 1.0, 1800)
        width = np.sin(u * math.pi) * 0.34
        lx = side * (0.05 + u * 0.68)
        ly = v * width
        lz = -0.62 + 0.22 * side + 0.26 * np.sin(u * math.pi) - 0.08 * (v ** 2)
        pts.append(np.stack([lx, ly, lz], axis=-1))
        g = np.clip(0.55 + 0.45 * np.sin(u * math.pi), 0.3, 1.0)
        cols.append(np.stack([30 * g, 215 * g, 95 * g], axis=-1))

    return np.vstack(pts).astype(np.float32), np.vstack(cols).astype(np.float32)


def main():
    pygame.init()
    screen = pygame.display.set_mode((W, H))
    pygame.display.set_caption("Rose Particles 3D")
    clock = pygame.time.Clock()

    # Superficie de brillo (bloom) a menor resolución para ir fluido a 60 FPS
    glow_surf = pygame.Surface((W // 4, H // 4))

    pts, base_cols = generate_rose_particles()
    spin = 0.0
    running = True

    while running:
        for e in pygame.event.get():
            if e.type == pygame.QUIT:
                running = False

        screen.fill((2, 0, 3))

        c, s = math.cos(spin), math.sin(spin)
        x, y, z = pts[:, 0], pts[:, 1], pts[:, 2]

        # Rotación en Y y ligera inclinación en X
        xr = x * c - y * s
        yr = x * s + y * c
        pitch = 0.28
        cp, sp = math.cos(pitch), math.sin(pitch)
        zr = z * cp - yr * sp
        yr2 = z * sp + yr * cp

        # Perspectiva
        depth = np.maximum(2.6 - yr2, 0.4)
        scale = 520.0 / depth
        px = (W * 0.5 + xr * scale).astype(np.int32)
        py = (H * 0.56 - zr * scale).astype(np.int32)

        # Ordenar de atrás hacia adelante para oclusión realista
        order = np.argsort(depth)[::-1]
        px, py = px[order], py[order]
        cols = base_cols[order]
        shade = np.clip(1.35 / depth[order], 0.35, 1.35)

        valid = (px >= 0) & (px < W) & (py >= 0) & (py < H)
        px, py = px[valid], py[valid]
        cols = np.clip(cols[valid] * shade[valid, None], 0, 255).astype(np.uint8)

        # Dibujo rápido en buffer de píxeles
        arr = pygame.surfarray.pixels3d(screen)
        arr[px, py] = cols
        del arr

        # Bloom aditivo suave
        glow_surf.fill((0, 0, 0))
        small = pygame.transform.smoothscale(screen, (W // 4, H // 4))
        glow_surf.blit(small, (0, 0))
        bloom = pygame.transform.smoothscale(glow_surf, (W, H))
        screen.blit(bloom, (0, 0), special_flags=pygame.BLEND_RGBA_ADD)

        spin += 0.018
        pygame.display.flip()
        clock.tick(FPS)

    pygame.quit()


if __name__ == "__main__":
    main()