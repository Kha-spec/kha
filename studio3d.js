// studio3d.js - Unified Parallax Scene + Multi-Color Garment Flip 3D + Video 2 Hanging Rack Physics
(function (global) {
    'use strict';

    const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    function resolveAssetUrl(url) {
        if (!url || typeof url !== 'string') return url;
        if (url.startsWith('http') || url.startsWith('data:') || url.startsWith('/')) return url;
        return (global.location && global.location.protocol !== 'file:') ? '/' + url : url;
    }

    // 1. PARALLAX 3D CHO KHÔNG GIAN THỐNG NHẤT (BÉ & PHÒNG STUDIO CÙNG 1 KHÔNG GIAN)
    class StudioParallaxEngine {
        constructor(stageId, sceneLayerId) {
            this.stage = document.getElementById(stageId);
            this.sceneLayer = document.getElementById(sceneLayerId);
            if (!this.stage || !this.sceneLayer) return;

            this.targetX = 0; this.targetY = 0;
            this.curX = 0; this.curY = 0;
            this._rafId = null;
            this._rect = null;
            this._bind();
        }

        _bind() {
            this.stage.addEventListener('pointerenter', () => {
                this._rect = this.stage.getBoundingClientRect();
            }, { passive: true });
            this.stage.addEventListener('pointermove', (e) => {
                if (!this._rect) this._rect = this.stage.getBoundingClientRect();
                const rect = this._rect;
                if (!rect || !rect.width || !rect.height) return;
                this.targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
                this.targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
                this._startLoop();
            }, { passive: true });
            this.stage.addEventListener('pointerleave', () => {
                this.targetX = 0; this.targetY = 0;
                this._rect = null;
                this._startLoop();
            }, { passive: true });
        }

        _startLoop() {
            if (!this._rafId) {
                this._rafId = requestAnimationFrame(() => this._loop());
            }
        }

        _loop() {
            this._rafId = null;
            this.curX += (this.targetX - this.curX) * 0.08;
            this.curY += (this.targetY - this.curY) * 0.08;
            const settled = Math.abs(this.targetX - this.curX) < 0.002 && Math.abs(this.targetY - this.curY) < 0.002;
            if (settled) {
                this.curX = this.targetX;
                this.curY = this.targetY;
            }
            this.sceneLayer.style.transform = `perspective(1400px) scale(1.035) translate3d(${(-this.curX * 10).toFixed(2)}px, ${(-this.curY * 5).toFixed(2)}px, 0) rotateY(${(this.curX * 1.4).toFixed(2)}deg)`;
            if (!settled) this._startLoop();
        }
    }

    // 2. BỘ LẬT XOAY 3D MẶT TRƯỚC ↔ MẶT SAU & ĐỔI MÀU TRỰC TIẾP (VIDEO 2)
    class GarmentFlip3D {
        constructor(containerId) {
            this.container = document.getElementById(containerId);
            if (!this.container) return;

            this.angleY = 0;
            this.targetAngleY = 0;
            this.dragging = false;
            this.lastX = 0;
            this.onSideChange = null;
            this._rafId = null;
            this._renderShell();
            this._bind();
        }

        _renderShell() {
            this.container.innerHTML = `
                <div class="flip3d-scene relative w-full h-full flex items-start justify-center select-none cursor-grab pt-4">
                    <!-- Thanh sào treo ngang giống Video 2 Replay -->
                    <div class="absolute inset-x-0 top-[18px] h-[2px] bg-zinc-900 z-0"></div>
                    <div class="flip3d-card relative w-full h-full z-10">
                        <div class="flip3d-face flip3d-front absolute inset-0 flex items-start justify-center px-4 pb-3 pt-0 bg-transparent">
                            <img width="480" height="593" fetchpriority="high" decoding="async" class="flip3d-front-img max-h-full max-w-full w-auto h-full object-contain object-top drop-shadow-[0_14px_22px_rgba(0,0,0,0.14)] pointer-events-none transition-transform duration-300" src="${TRANSPARENT_PIXEL}" alt="Mặt trước">
                        </div>
                        <div class="flip3d-face flip3d-back absolute inset-0 flex items-start justify-center px-4 pb-3 pt-0 bg-transparent">
                            <img width="480" height="593" decoding="async" class="flip3d-back-img max-h-full max-w-full w-auto h-full object-contain object-top drop-shadow-[0_14px_22px_rgba(0,0,0,0.14)] pointer-events-none hidden transition-transform duration-300" src="${TRANSPARENT_PIXEL}" alt="Mặt sau">
                            <div class="flip3d-back-specs hidden max-w-xs w-full mt-8 p-5 rounded-3xl bg-[#FAF7F2] border-2 border-[#E5DEC9] text-left space-y-2.5 shadow-inner">
                                <div class="text-[10px] font-extrabold uppercase tracking-widest text-[#D95D39]">✨ THÔNG SỐ & CHẤT LIỆU</div>
                                <h4 class="flip3d-spec-title font-display font-extrabold text-sm text-[#111318]"></h4>
                                <p class="flip3d-spec-desc text-xs text-[#4B5563] leading-relaxed"></p>
                                <div class="flip3d-spec-table text-[11px] text-[#111318] space-y-1 pt-2 border-t border-[#E5DEC9]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            this.sceneEl = this.container.querySelector('.flip3d-scene');
            this.cardEl = this.container.querySelector('.flip3d-card');
            this.frontImg = this.container.querySelector('.flip3d-front-img');
            this.backImg = this.container.querySelector('.flip3d-back-img');
            this.backSpecs = this.container.querySelector('.flip3d-back-specs');
        }

        loadProduct(product, colorIdx = 0) {
            if (!product || !this.frontImg) return;
            this.targetAngleY = 0;
            this.angleY = 0;
            if (this.cardEl) this.cardEl.style.transform = 'rotateY(0deg)';
            this.setColorVariant(product, colorIdx);
        }

        setColorVariant(product, colorIdx = 0) {
            if (!product || !this.frontImg) return;
            const cObj = (product.colors && product.colors[colorIdx]) || null;
            const frontSrc = resolveAssetUrl((cObj && cObj.image) || product.image || product.modelImage || '');
            const backSrc = resolveAssetUrl((cObj && cObj.backImage !== undefined) ? cObj.backImage : (product.backImage || ''));
            const colorLabel = (cObj && cObj.name) ? ` (${cObj.name})` : '';

            // Đung đưa nhẹ trên móc khi đổi màu giống Video 2
            this.frontImg.style.transformOrigin = '50% 4px';
            this.frontImg.style.transform = 'rotate(4deg)';
            setTimeout(() => { if (this.frontImg) this.frontImg.style.transform = 'rotate(0deg)'; }, 180);

            this.frontImg.src = frontSrc || TRANSPARENT_PIXEL;
            this.frontImg.alt = product.name + colorLabel + ' - Mặt trước';

            if (backSrc) {
                this.backImg.src = backSrc;
                this.backImg.alt = product.name + colorLabel + ' - Mặt sau';
                this.backImg.classList.remove('hidden');
                this.backSpecs.classList.add('hidden');
            } else {
                this.backImg.classList.add('hidden');
                this.backSpecs.classList.remove('hidden');
                this.backSpecs.querySelector('.flip3d-spec-title').textContent = product.name;
                this.backSpecs.querySelector('.flip3d-spec-desc').textContent = product.desc || '';
                const rows = (product.measurements && product.measurements.table) || [];
                this.backSpecs.querySelector('.flip3d-spec-table').innerHTML = rows.map(r =>
                    `<div class="flex justify-between font-semibold"><span>Size ${r.size} (${r.weight || ''})</span><span>Dài ${r.length} • Ngực/Bụng ${r.chest}</span></div>`
                ).join('');
            }
        }

        showSide(side) {
            const base = Math.round(this.targetAngleY / 360) * 360;
            this.targetAngleY = base + (side === 'back' ? 180 : 0);
            this._startLoop();
        }

        _bind() {
            if (!this.sceneEl) return;
            this.sceneEl.addEventListener('pointerdown', (e) => {
                this.dragging = true;
                this.lastX = e.clientX;
                this.sceneEl.style.cursor = 'grabbing';
            });
            window.addEventListener('pointermove', (e) => {
                if (!this.dragging) return;
                const dx = e.clientX - this.lastX;
                this.lastX = e.clientX;
                this.targetAngleY += dx * 0.85;
                this._startLoop();
            }, { passive: true });
            window.addEventListener('pointerup', () => {
                if (this.dragging) {
                    this.dragging = false;
                    this.sceneEl.style.cursor = 'grab';
                    const mod = ((this.targetAngleY % 360) + 360) % 360;
                    const isBack = mod > 90 && mod < 270;
                    const base = Math.round((this.targetAngleY - (isBack ? 180 : 0)) / 360) * 360;
                    this.targetAngleY = base + (isBack ? 180 : 0);
                    this._startLoop();
                    if (typeof this.onSideChange === 'function') this.onSideChange(isBack ? 'back' : 'front');
                }
            });
        }

        _startLoop() {
            if (!this._rafId) {
                this._rafId = requestAnimationFrame(() => this._loop());
            }
        }

        _loop() {
            this._rafId = null;
            if (!this.cardEl) return;
            this.angleY += (this.targetAngleY - this.angleY) * 0.14;
            const settled = !this.dragging && Math.abs(this.targetAngleY - this.angleY) < 0.05;
            if (settled) this.angleY = this.targetAngleY;
            this.cardEl.style.transform = `rotateY(${this.angleY.toFixed(2)}deg)`;
            if (!settled) this._startLoop();
        }
    }

    // 3. VẬT LÝ CON LẮC CHO GIÁ TREO NGANG CHUẨN VIDEO 2 (REPLAY)
    class HangingRackPhysics {
        constructor(trackId) {
            this.track = document.getElementById(trackId);
            if (!this.track) return;
            this.items = [];
            this.lastScrollLeft = 0;
            this.running = false;
            this._rafId = null;
            this._bindEvents();
        }

        refreshItems() {
            if (!this.track) return;
            this.items = Array.from(this.track.querySelectorAll('.rack-hanger-item')).map(el => ({
                el, angle: 0, vel: 0
            }));
        }

        _wake() {
            if (!this.running && this.items.length > 0) {
                this.running = true;
                this._rafId = requestAnimationFrame(() => this._step());
            }
        }

        impulseAll(strength) {
            this.items.forEach((it, idx) => {
                it.vel += strength * (0.85 + (idx % 3) * 0.14);
            });
            this._wake();
        }

        impulseOne(idx, strength) {
            if (this.items[idx]) {
                this.items[idx].vel += strength;
                this._wake();
            }
        }

        _bindEvents() {
            if (!this.track) return;
            this.track.addEventListener('scroll', () => {
                const curLeft = this.track.scrollLeft;
                const delta = curLeft - this.lastScrollLeft;
                this.lastScrollLeft = curLeft;
                this.impulseAll(-Math.max(-24, Math.min(24, delta)) * 0.09);
            }, { passive: true });

            let dragging = false, startX = 0, startScroll = 0;
            this.track.addEventListener('pointerdown', (e) => {
                if (e.target.closest('button')) return;
                dragging = true; startX = e.clientX; startScroll = this.track.scrollLeft;
                this.track.style.cursor = 'grabbing';
            });
            window.addEventListener('pointermove', (e) => {
                if (!dragging) return;
                this.track.scrollLeft = startScroll - (e.clientX - startX);
            }, { passive: true });
            window.addEventListener('pointerup', () => {
                if (dragging) { dragging = false; this.track.style.cursor = 'grab'; }
            });
        }

        _step() {
            this._rafId = null;
            if (!this.running) return;
            let anyMoving = false;
            this.items.forEach(it => {
                const acc = -0.13 * it.angle;
                it.vel = (it.vel + acc) * 0.885;
                it.angle += it.vel;
                if (Math.abs(it.angle) > 0.02 || Math.abs(it.vel) > 0.02) {
                    it.el.style.transform = `rotate(${it.angle.toFixed(2)}deg)`;
                    anyMoving = true;
                } else if (it.angle !== 0 || it.vel !== 0) {
                    it.angle = 0;
                    it.vel = 0;
                    it.el.style.transform = 'rotate(0deg)';
                }
            });
            if (anyMoving) {
                this._rafId = requestAnimationFrame(() => this._step());
            } else {
                this.running = false;
            }
        }
    }

    global.StudioParallaxEngine = StudioParallaxEngine;
    global.GarmentFlip3D = GarmentFlip3D;
    global.HangingRackPhysics = HangingRackPhysics;
})(window);
