// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-opacity-90');
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('bg-opacity-90');
        nav.classList.remove('shadow-lg');
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 音频播放器功能
function initAudioPlayer() {
    const playButton = document.querySelector('.fa-play').parentElement;
    const progressBar = document.querySelector('.bg-gradient-to-r');
    const durationDisplay = document.querySelector('.text-xs.text-gray-400:last-child');
    let isPlaying = false;
    let currentTime = 0;
    const duration = 204; // 3:24 in seconds

    playButton.addEventListener('click', function() {
        isPlaying = !isPlaying;
        if (isPlaying) {
            this.innerHTML = '<i class="fa fa-pause"></i>';
            startTimer();
        } else {
            this.innerHTML = '<i class="fa fa-play"></i>';
            stopTimer();
        }
    });

    let timer;
    function startTimer() {
        timer = setInterval(() => {
            currentTime++;
            if (currentTime >= duration) {
                currentTime = 0;
                isPlaying = false;
                playButton.innerHTML = '<i class="fa fa-play"></i>';
                stopTimer();
            }
            updateProgress();
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timer);
    }

    function updateProgress() {
        const progress = (currentTime / duration) * 100;
        progressBar.style.width = `${progress}%`;
        
        // 更新时间显示
        const minutes = Math.floor(currentTime / 60);
        const seconds = currentTime % 60;
        const timeDisplay = document.querySelector('.text-xs.text-gray-400:first-child');
        timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    // 进度条点击功能
    const progressContainer = document.querySelector('.w-full.bg-gray-700');
    progressContainer.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const progress = (clickX / width) * 100;
        currentTime = (progress / 100) * duration;
        updateProgress();
    });
}

// 生成歌曲按钮功能
function initGenerateButton() {
    const generateButton = document.querySelector('button:contains("生成歌曲")');
    if (generateButton) {
        generateButton.addEventListener('click', function() {
            // 获取选择的音乐风格
            const musicStyle = document.getElementById('musicStyle');
            const selectedStyle = musicStyle ? musicStyle.value : '朋克摇滚';
            
            // 根据风格选择对应的音频文件
            const audioMap = {
                '朋克摇滚': 'aduio/1.MP3.mp3',
                '电子朋克': 'aduio/4.MP3.mp3',
                '后朋克': 'aduio/6 .MP4.mp3',
                '赛博朋克': 'aduio/7.MP4.mp3',
                '工业摇滚': 'aduio/8.MP4.mp3'
            };
            
            const audioSrc = audioMap[selectedStyle] || 'aduio/1.MP3.mp3';
            
            // 模拟生成过程
            this.textContent = '生成中...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = '生成歌曲';
                this.disabled = false;
                
                // 显示成功消息
                alert('歌曲生成成功！');
                
                // 更新歌曲预览区域
                const songTitle = document.querySelector('#demo h4.font-bold');
                const songInfo = document.querySelector('#demo p.text-sm.text-gray-400');
                const songLyrics = document.querySelector('#demo .flex.items-center:last-child span.text-sm');
                
                if (songTitle) songTitle.textContent = selectedStyle + ' (AI 生成)';
                if (songInfo) songInfo.textContent = 'AI 生成 | ' + selectedStyle;
                if (songLyrics) songLyrics.textContent = '霓虹闪烁的街头，机械心脏在跳动...';
                
                // 创建并添加音频元素
                let audioElement = document.getElementById('generatedAudio');
                if (!audioElement) {
                    audioElement = document.createElement('audio');
                    audioElement.id = 'generatedAudio';
                    audioElement.src = audioSrc;
                    audioElement.preload = 'metadata';
                    document.querySelector('#demo').appendChild(audioElement);
                } else {
                    audioElement.src = audioSrc;
                }
                
                // 更新播放按钮状态
                const playButton = document.querySelector('#demo .w-12.h-12.bg-gradient-to-r');
                if (playButton) {
                    playButton.innerHTML = '<i class="fa fa-pause"></i>';
                    
                    // 添加播放功能
                    playButton.onclick = function() {
                        if (audioElement.paused) {
                            audioElement.play().catch(error => {
                                console.error('播放失败:', error);
                                alert('播放失败，请检查浏览器权限或网络连接');
                            });
                            this.innerHTML = '<i class="fa fa-pause"></i>';
                        } else {
                            audioElement.pause();
                            this.innerHTML = '<i class="fa fa-play"></i>';
                        }
                    };
                }
                
                // 自动播放
                audioElement.play().catch(error => {
                    console.error('播放失败:', error);
                });
            }, 2000);
        });
    }
}

// 重新生成按钮功能
function initRegenerateButton() {
    const regenerateButton = document.querySelector('button:contains("重新生成")');
    if (regenerateButton) {
        regenerateButton.addEventListener('click', function() {
            // 模拟重新生成过程
            this.textContent = '重新生成中...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = '重新生成';
                this.disabled = false;
                
                // 显示成功消息
                alert('歌曲重新生成成功！');
                
                // 恢复到原界面
                const songTitle = document.querySelector('#demo h4.font-bold');
                const songInfo = document.querySelector('#demo p.text-sm.text-gray-400');
                const songLyrics = document.querySelector('#demo .flex.items-center:last-child span.text-sm');
                const playButton = document.querySelector('#demo .w-12.h-12.bg-gradient-to-r');
                
                if (songTitle) songTitle.textContent = '未命名歌曲';
                if (songInfo) songInfo.textContent = '朋克摇滚 | 120 BPM';
                if (songLyrics) songLyrics.textContent = 'AI 生成中...';
                if (playButton) playButton.innerHTML = '<i class="fa fa-play"></i>';
                
                // 停止并移除音频元素
                const audioElement = document.getElementById('generatedAudio');
                if (audioElement) {
                    audioElement.pause();
                    audioElement.remove();
                }
            }, 1500);
        });
    }
}

// 下载歌曲按钮功能
function initDownloadButton() {
    const downloadButton = document.querySelector('button:contains("下载歌曲")');
    if (downloadButton) {
        downloadButton.addEventListener('click', function() {
            // 模拟下载过程
            this.textContent = '下载中...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = '下载歌曲';
                this.disabled = false;
                
                // 显示成功消息
                alert('歌曲下载成功！');
            }, 1000);
        });
    }
}

// 情绪按钮功能
function initMoodButtons() {
    const moodButtons = document.querySelectorAll('button:contains("愤怒"), button:contains("叛逆"), button:contains("忧郁")');
    moodButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的激活状态
            moodButtons.forEach(btn => {
                btn.classList.remove('border-cyan-500');
                btn.classList.remove('bg-cyan-500/10');
            });
            
            // 添加当前按钮的激活状态
            this.classList.add('border-cyan-500');
            this.classList.add('bg-cyan-500/10');
        });
    });
}

// 开始创作按钮功能
function initStartCreatingButton() {
    // 直接选择包含立即创作文本的按钮
    const startButtons = document.querySelectorAll('button');
    startButtons.forEach(button => {
        if (button.textContent.includes('立即创作') || button.textContent.includes('开始创作')) {
            button.addEventListener('click', function() {
                document.querySelector('#demo').scrollIntoView({ behavior: 'smooth' });
            });
        }
    });
}

// 观看演示按钮功能
function initWatchDemoButton() {
    const demoButton = document.querySelector('button:contains("观看演示")');
    if (demoButton) {
        demoButton.addEventListener('click', function() {
            // 跳转到Bilibili视频链接
            window.open('https://www.bilibili.com/video/BV1ZDfxBnEN1?t=76.2', '_blank');
        });
    }
}

// 保存歌曲按钮功能
function initSaveSongButton() {
    const saveButton = document.querySelector('button:contains("保存歌曲")');
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            alert('歌曲已保存到您的账户！');
        });
    }
}

// 视频播放模块功能
function initVideoPlayer() {
    const video = document.getElementById('mainVideo');
    const videoOverlay = document.getElementById('videoOverlay');
    const playButton = videoOverlay.querySelector('.w-20.h-20.bg-gradient-to-r');
    const expandButton = document.querySelector('.fa-expand').parentElement;
    
    // 播放/暂停视频
    function togglePlay() {
        if (video.paused) {
            video.play().catch(error => {
                console.error('视频播放失败:', error);
                alert('视频播放失败，请检查浏览器权限或网络连接');
            });
            videoOverlay.style.display = 'none';
        } else {
            video.pause();
            videoOverlay.style.display = 'flex';
        }
    }
    
    // 点击播放按钮
    if (playButton) {
        playButton.addEventListener('click', togglePlay);
    }
    
    // 点击视频区域
    if (video) {
        video.addEventListener('click', togglePlay);
        
        // 视频结束时显示播放按钮
        video.addEventListener('ended', function() {
            videoOverlay.style.display = 'flex';
        });
    }
    
    // 全屏功能
    if (expandButton) {
        expandButton.addEventListener('click', function() {
            if (video) {
                if (!document.fullscreenElement) {
                    video.requestFullscreen().catch(error => {
                        console.error('全屏请求失败:', error);
                        alert('全屏请求失败，请检查浏览器权限');
                    });
                } else {
                    if (document.exitFullscreen) {
                        document.exitFullscreen();
                    }
                }
            }
        });
    }
}

// 音乐播放模块功能
function initMusicPlayer() {
    const playButtons = document.querySelectorAll('.song-btn');
    const audioElements = [
        document.getElementById('audio0'),
        document.getElementById('audio1'),
        document.getElementById('audio2')
    ];
    
    // 停止所有音频
    function stopAllAudio() {
        audioElements.forEach(audio => {
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
            }
        });
        
        // 重置所有按钮状态
        playButtons.forEach(btn => {
            btn.classList.remove('bg-gradient-to-r', 'from-pink-500', 'to-cyan-500', 'text-black');
            btn.classList.add('bg-gray-700', 'text-gray-400');
            btn.innerHTML = '<i class="fa fa-play"></i>';
        });
    }
    
    // 为每个按钮添加点击事件
    playButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const audio = audioElements[index];
            
            if (!audio) return;
            
            // 检查当前音频是否正在播放
            if (audio.paused) {
                // 停止其他音频
                stopAllAudio();
                
                // 播放当前音频
                audio.play().catch(error => {
                    console.error('播放失败:', error);
                    alert('播放失败，请检查浏览器权限或网络连接');
                });
                
                // 更新按钮状态
                this.classList.remove('bg-gray-700', 'text-gray-400');
                this.classList.add('bg-gradient-to-r', 'from-pink-500', 'to-cyan-500', 'text-black');
                this.innerHTML = '<i class="fa fa-pause"></i>';
            } else {
                // 暂停当前音频
                audio.pause();
                
                // 更新按钮状态
                this.classList.remove('bg-gradient-to-r', 'from-pink-500', 'to-cyan-500', 'text-black');
                this.classList.add('bg-gray-700', 'text-gray-400');
                this.innerHTML = '<i class="fa fa-play"></i>';
            }
        });
    });
    
    // 为每个音频元素添加结束事件
    audioElements.forEach((audio, index) => {
        if (audio) {
            audio.addEventListener('ended', function() {
                const button = playButtons[index];
                if (button) {
                    button.classList.remove('bg-gradient-to-r', 'from-pink-500', 'to-cyan-500', 'text-black');
                    button.classList.add('bg-gray-700', 'text-gray-400');
                    button.innerHTML = '<i class="fa fa-play"></i>';
                }
            });
        }
    });
}

// 初始化所有功能
function initAll() {
    initAudioPlayer();
    initGenerateButton();
    initRegenerateButton();
    initDownloadButton();
    initMoodButtons();
    initStartCreatingButton();
    initWatchDemoButton();
    initSaveSongButton();
    initVideoPlayer();
    initMusicPlayer();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initAll);

// 为不支持 :contains 选择器的浏览器添加polyfill
if (!CSS.supports('selector(:contains())')) {
    (function() {
        const cssContains = function() {
            const styles = document.styleSheets;
            for (let i = 0; i < styles.length; i++) {
                const rules = styles[i].cssRules || styles[i].rules;
                for (let j = 0; j < rules.length; j++) {
                    const rule = rules[j];
                    if (rule.selectorText && rule.selectorText.includes(':contains(')) {
                        const text = rule.selectorText.match(/:contains\((.*?)\)/)[1].replace(/['"]/g, '');
                        const selector = rule.selectorText.replace(/:contains\(.*?\)/, '');
                        const elements = document.querySelectorAll(selector);
                        elements.forEach(element => {
                            if (element.textContent.includes(text)) {
                                element.classList.add('contains-' + text.replace(/\s+/g, '-'));
                            }
                        });
                    }
                }
            }
        };
        
        // 重写 querySelector 和 querySelectorAll 以支持 :contains
        const originalQuerySelector = document.querySelector.bind(document);
        const originalQuerySelectorAll = document.querySelectorAll.bind(document);
        
        document.querySelector = function(selector) {
            if (selector.includes(':contains(')) {
                const text = selector.match(/:contains\((.*?)\)/)[1].replace(/['"]/g, '');
                const baseSelector = selector.replace(/:contains\(.*?\)/, '');
                const elements = document.querySelectorAll(baseSelector);
                for (let i = 0; i < elements.length; i++) {
                    if (elements[i].textContent.includes(text)) {
                        return elements[i];
                    }
                }
                return null;
            }
            return originalQuerySelector(selector);
        };
        
        document.querySelectorAll = function(selector) {
            if (selector.includes(':contains(')) {
                const text = selector.match(/:contains\((.*?)\)/)[1].replace(/['"]/g, '');
                const baseSelector = selector.replace(/:contains\(.*?\)/, '');
                const elements = document.querySelectorAll(baseSelector);
                const result = [];
                for (let i = 0; i < elements.length; i++) {
                    if (elements[i].textContent.includes(text)) {
                        result.push(elements[i]);
                    }
                }
                return result;
            }
            return originalQuerySelectorAll(selector);
        };
    })();
}

// 添加动画效果
function addAnimations() {
    // 为英雄区域文本添加动画
    const heroText = document.querySelector('#home h2');
    if (heroText) {
        heroText.classList.add('animate-pulse');
    }
    
    // 为功能卡片添加动画
    const featureCards = document.querySelectorAll('#features .bg-gray-900');
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 200);
    });
    
    // 为创作界面添加动画
    const creationPanel = document.querySelector('#demo .bg-gray-800');
    if (creationPanel) {
        creationPanel.style.opacity = '0';
        creationPanel.style.transform = 'scale(0.95)';
        creationPanel.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            creationPanel.style.opacity = '1';
            creationPanel.style.transform = 'scale(1)';
        }, 300);
    }
}

// 滚动时添加动画
window.addEventListener('scroll', function() {
    const featuresSection = document.querySelector('#features');
    const demoSection = document.querySelector('#demo');
    const aboutSection = document.querySelector('#about');
    
    const sections = [featuresSection, demoSection, aboutSection];
    sections.forEach(section => {
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        }
    });
});

// 初始化页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        addAnimations();
    }, 100);
});