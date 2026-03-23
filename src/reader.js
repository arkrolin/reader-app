// 冰织的TypeScript阅读器应用
class ReaderApp {
    private currentPage: number = 0;
    private pages: string[] = [];
    private autoPlayInterval?: number;
    private settings = {
        backgroundColor: '#f5f5dc',
        textColor: '#2c3e50',
        fontSize: 18,
        fontFamily: 'Serif',
        autoPlaySpeed: 3000,
        isAutoPlaying: false
    };

    constructor() {
        this.initializePages();
        this.initializeEventListeners();
        this.loadSettings();
        this.render();
    }

    private initializePages(): void {
        this.pages = [
            "第一章 开始阅读之旅\n\n在遥远的山谷中，有一座古老的图书馆，里面收藏着无数智慧的书籍。每一本书都等待着有缘人的开启，每一个故事都渴望被倾听。\n\n阳光透过彩色玻璃窗洒在书架上，尘埃在光束中轻柔地舞蹈，仿佛在为即将开始的阅读仪式伴舞。",
            "第二章 文字的魅力\n\n文字是人类文明的瑰宝，它们承载着思想、情感和智慧。当我们翻开一本书，就像是打开了一扇通往另一个世界的门。\n\n在这里，我们可以与古人对话，与智者交流，与诗人共情。每一个字符都闪烁着独特的光芒，每一句话都蕴含着深刻的哲理。",
            "第三章 阅读的境界\n\n真正的阅读不仅仅是眼睛扫过文字，更是心灵与心灵的碰撞。它需要我们静下心来，放下浮躁，让自己完全沉浸在故事的海洋中。\n\n在阅读的境界里，时间仿佛静止，空间变得无限。我们可以在书中遨游四海，穿越古今，体验不同的人生。",
            "第四章 知识的力量\n\n知识如同甘露，滋润着干渴的心田；知识如同明灯，照亮前行的道路；知识如同翅膀，带我们飞向更高的天空。\n\n每一本书都是一位良师益友，每一次阅读都是一次心灵的洗礼。在知识的海洋中，我们不断成长，不断完善自己。",
            "第五章 永恒的阅读\n\n阅读是一种永恒的习惯，一种美好的享受，一种精神的寄托。无论时代如何变迁，科技如何发展，纸质书的墨香和电子屏的光影都有其独特的魅力。\n\n愿每一个热爱阅读的人，都能在书海中找到属于自己的那片天空。"
        ];
    }

    private initializeEventListeners(): void {
        // 键盘事件
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // 鼠标点击事件
        document.getElementById('prevBtn')?.addEventListener('click', () => this.prevPage());
        document.getElementById('nextBtn')?.addEventListener('click', () => this.nextPage());
        document.getElementById('toggleAutoBtn')?.addEventListener('click', () => this.toggleAutoPlay());
        
        // 设置面板事件
        document.getElementById('bgColorPicker')?.addEventListener('change', (e) => this.updateSetting('backgroundColor', (e.target as HTMLInputElement).value));
        document.getElementById('textColorPicker')?.addEventListener('change', (e) => this.updateSetting('textColor', (e.target as HTMLInputElement).value));
        document.getElementById('fontSizeSlider')?.addEventListener('input', (e) => this.updateSetting('fontSize', parseInt((e.target as HTMLInputElement).value)));
        document.getElementById('fontFamilySelect')?.addEventListener('change', (e) => this.updateSetting('fontFamily', (e.target as HTMLSelectElement).value));
        document.getElementById('speedSlider')?.addEventListener('input', (e) => this.updateSetting('autoPlaySpeed', parseInt((e.target as HTMLInputElement).value)));
        
        // 翻页区域点击
        document.getElementById('contentArea')?.addEventListener('click', (e) => {
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            
            if (clickX < width / 3) {
                this.prevPage();
            } else if (clickX > 2 * width / 3) {
                this.nextPage();
            }
        });
    }

    private handleKeyDown(event: KeyboardEvent): void {
        switch(event.key) {
            case 'ArrowLeft':
            case 'PageUp':
                event.preventDefault();
                this.prevPage();
                break;
            case 'ArrowRight':
            case 'PageDown':
            case ' ':
                event.preventDefault();
                this.nextPage();
                break;
            case 'Home':
                event.preventDefault();
                this.goToPage(0);
                break;
            case 'End':
                event.preventDefault();
                this.goToPage(this.pages.length - 1);
                break;
            case 'a':
            case 'A':
                event.preventDefault();
                this.toggleAutoPlay();
                break;
        }
    }

    private render(): void {
        this.updateContent();
        this.updateControls();
        this.updateSettingsPanel();
        this.applySettings();
    }

    private updateContent(): void {
        const contentElement = document.getElementById('content') as HTMLElement;
        if (contentElement && this.pages[this.currentPage]) {
            contentElement.textContent = this.pages[this.currentPage];
        }
        
        const pageInfoElement = document.getElementById('pageInfo') as HTMLElement;
        if (pageInfoElement) {
            pageInfoElement.textContent = `${this.currentPage + 1} / ${this.pages.length}`;
        }
    }

    private updateControls(): void {
        const prevBtn = document.getElementById('prevBtn') as HTMLButtonElement;
        const nextBtn = document.getElementById('nextBtn') as HTMLButtonElement;
        
        if (prevBtn) prevBtn.disabled = this.currentPage === 0;
        if (nextBtn) nextBtn.disabled = this.currentPage === this.pages.length - 1;
    }

    private updateSettingsPanel(): void {
        const bgColorPicker = document.getElementById('bgColorPicker') as HTMLInputElement;
        const textColorPicker = document.getElementById('textColorPicker') as HTMLInputElement;
        const fontSizeSlider = document.getElementById('fontSizeSlider') as HTMLInputElement;
        const fontFamilySelect = document.getElementById('fontFamilySelect') as HTMLSelectElement;
        const speedSlider = document.getElementById('speedSlider') as HTMLInputElement;
        const autoPlayStatus = document.getElementById('autoPlayStatus') as HTMLElement;
        
        if (bgColorPicker) bgColorPicker.value = this.settings.backgroundColor;
        if (textColorPicker) textColorPicker.value = this.settings.textColor;
        if (fontSizeSlider) fontSizeSlider.value = this.settings.fontSize.toString();
        if (fontFamilySelect) fontFamilySelect.value = this.settings.fontFamily;
        if (speedSlider) speedSlider.value = this.settings.autoPlaySpeed.toString();
        if (autoPlayStatus) autoPlayStatus.textContent = this.settings.isAutoPlaying ? '运行中' : '已暂停';
    }

    private applySettings(): void {
        const body = document.body;
        const content = document.getElementById('content') as HTMLElement;
        
        if (body) {
            body.style.backgroundColor = this.settings.backgroundColor;
            body.style.color = this.settings.textColor;
        }
        
        if (content) {
            content.style.fontSize = `${this.settings.fontSize}px`;
            content.style.fontFamily = this.settings.fontFamily;
        }
    }

    private updateSetting(key: string, value: any): void {
        (this.settings as any)[key] = value;
        this.saveSettings();
        this.applySettings();
    }

    private saveSettings(): void {
        localStorage.setItem('readerSettings', JSON.stringify(this.settings));
    }

    private loadSettings(): void {
        const saved = localStorage.getItem('readerSettings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
    }

    // 公共方法
    nextPage(): void {
        if (this.currentPage < this.pages.length - 1) {
            this.currentPage++;
            this.render();
        }
    }

    prevPage(): void {
        if (this.currentPage > 0) {
            this.currentPage--;
            this.render();
        }
    }

    goToPage(page: number): void {
        if (page >= 0 && page < this.pages.length) {
            this.currentPage = page;
            this.render();
        }
    }

    toggleAutoPlay(): void {
        this.settings.isAutoPlaying = !this.settings.isAutoPlaying;
        
        if (this.settings.isAutoPlaying) {
            this.startAutoPlay();
        } else {
            this.stopAutoPlay();
        }
        
        this.saveSettings();
        this.render();
    }

    private startAutoPlay(): void {
        this.autoPlayInterval = window.setInterval(() => {
            if (this.currentPage < this.pages.length - 1) {
                this.nextPage();
            } else {
                this.stopAutoPlay();
                this.settings.isAutoPlaying = false;
                this.saveSettings();
                this.render();
            }
        }, this.settings.autoPlaySpeed);
    }

    private stopAutoPlay(): void {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = undefined;
        }
    }
}

// 全局函数供HTML调用
declare global {
    interface Window {
        readerApp: ReaderApp;
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    window.readerApp = new ReaderApp();
});