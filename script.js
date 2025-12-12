const episodes = [
            {
                id: 1,
                title: "The Power of Mindful Decision Making",
                description: "Explore how mindfulness transforms decision-making for better personal and professional outcomes.",
                date: "April 15, 2023",
                duration: "45 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
                showNotes: [
                    "Understanding the neuroscience behind decision fatigue",
                    "Practical mindfulness exercises to implement daily",
                    "How to create space between stimulus and response",
                    "Case studies of mindful leaders and their approaches",
                    "Tools for reducing decision anxiety",
                    "The connection between mindfulness and intuition"
                ]
            },
            {
                id: 2,
                title: "Finding Purpose in Your Daily Routine",
                description: "Discover how to infuse meaning into everyday tasks and transform routine into ritual.",
                date: "April 8, 2023",
                duration: "52 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
                showNotes: [
                    "The psychology of habit formation",
                    "Creating meaningful morning and evening rituals",
                    "Finding purpose in mundane tasks",
                    "The Japanese concept of Ikigai",
                    "Case studies of people who transformed their routines",
                    "Tools for tracking and optimizing daily habits"
                ]
            },
            {
                id: 3,
                title: "Overcoming Imposter Syndrome",
                description: "Strategies to recognize and overcome imposter syndrome in creative and professional spaces.",
                date: "April 1, 2023",
                duration: "38 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
                showNotes: [
                    "Identifying the root causes of imposter syndrome",
                    "Cognitive restructuring techniques",
                    "Building evidence against imposter thoughts",
                    "The role of community and mentorship",
                    "Embracing imperfection as a strength",
                    "Tools for building self-compassion"
                ]
            },
            {
                id: 4,
                title: "The Art of Deep Work",
                description: "Master the skill of focused work in an age of constant distraction and digital noise.",
                date: "March 25, 2023",
                duration: "49 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
                imageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80",
                showNotes: [
                    "The neuroscience of focus and attention",
                    "Creating a distraction-free environment",
                    "Time blocking techniques that actually work",
                    "The role of rituals in entering flow states",
                    "Digital minimalism for knowledge workers",
                    "Measuring and improving your focus capacity"
                ]
            },
            {
                id: 5,
                title: "Building Resilience in Uncertain Times",
                description: "Learn how to cultivate mental and emotional resilience when facing uncertainty and change.",
                date: "March 18, 2023",
                duration: "56 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                imageUrl: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80",
                showNotes: [
                    "Understanding the psychological foundations of resilience",
                    "Practices for emotional regulation during stress",
                    "Building a resilience toolkit",
                    "The role of community and social support",
                    "Case studies of resilient leaders",
                    "Creating a personal resilience plan"
                ]
            },
            {
                id: 6,
                title: "Mindful Communication for Better Relationships",
                description: "Transform your personal and professional relationships through mindful communication practices.",
                date: "March 11, 2023",
                duration: "42 min",
                audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
                imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
                showNotes: [
                    "The four components of non-violent communication",
                    "Active listening techniques that build connection",
                    "Managing difficult conversations with mindfulness",
                    "The role of empathy in effective communication",
                    "Cultural considerations in mindful communication",
                    "Practices for daily communication improvement"
                ]
            }
        ];

        // Global Variables
        let currentEpisodeIndex = 0;
        let isPlaying = false;
        let currentAudio = null;

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('nav a[data-page]');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        const audioPlayer = document.getElementById('audioPlayer');
        const audioElement = document.getElementById('audioElement');
        const playBtn = document.getElementById('playBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const progressBar = document.getElementById('progressBar');
        const progressContainer = document.getElementById('progressContainer');
        const currentTimeEl = document.getElementById('currentTime');
        const durationEl = document.getElementById('duration');
        const playerTitle = document.getElementById('playerTitle');
        
        // Single Episode Page Elements
        const singleEpisodePage = document.getElementById('single-episode');
        const singleEpisodeTitle = document.getElementById('singleEpisodeTitle');
        const singleEpisodeDescription = document.getElementById('singleEpisodeDescription');
        const singleEpisodeDate = document.getElementById('singleEpisodeDate');
        const singleEpisodeDuration = document.getElementById('singleEpisodeDuration');
        const singleEpisodeImage = document.getElementById('singleEpisodeImage');
        const showNotes = document.getElementById('showNotes');
        
        // Large Audio Player Elements
        const largeAudioElement = document.getElementById('largeAudioElement');
        const largePlayBtn = document.getElementById('largePlayBtn');
        const largePrevBtn = document.getElementById('largePrevBtn');
        const largeNextBtn = document.getElementById('largeNextBtn');
        const largeProgressBar = document.getElementById('largeProgressBar');
        const largeProgressContainer = document.getElementById('largeProgressContainer');
        const largeCurrentTime = document.getElementById('largeCurrentTime');
        const largeDuration = document.getElementById('largeDuration');
        const largePlayerTitle = document.getElementById('largePlayerTitle');
        
        // Contact Form Elements
        const contactForm = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const successMessage = document.getElementById('successMessage');

        // Initialize the application
        function init() {
            loadLatestEpisodes();
            loadAllEpisodes();
            setupEventListeners();
            setupAudioPlayer();
            setupContactForm();
            setupShareButtons();
            setupNavigationButtons();
        }

        // Load latest episodes on homepage
        function loadLatestEpisodes() {
            const latestEpisodesContainer = document.getElementById('latestEpisodes');
            if (!latestEpisodesContainer) return;
            
            // Show only the first 3 episodes on homepage
            const latestEpisodes = episodes.slice(0, 3);
            
            latestEpisodesContainer.innerHTML = '';
            latestEpisodes.forEach(episode => {
                const episodeCard = createEpisodeCard(episode, true);
                latestEpisodesContainer.appendChild(episodeCard);
            });
        }

        // Load all episodes on episodes page
        function loadAllEpisodes() {
            const allEpisodesContainer = document.getElementById('allEpisodes');
            if (!allEpisodesContainer) return;
            
            allEpisodesContainer.innerHTML = '';
            episodes.forEach(episode => {
                const episodeCard = createEpisodeCard(episode, false);
                allEpisodesContainer.appendChild(episodeCard);
            });
        }

        // Create episode card element
        function createEpisodeCard(episode, isHomepage) {
            const card = document.createElement('div');
            card.className = isHomepage ? 'episode-card' : 'episode-page-card';
            card.dataset.id = episode.id;
            
            card.innerHTML = `
                <div class="episode-thumbnail">
                    <img src="${episode.imageUrl}" alt="${episode.title}">
                    <div class="play-btn" data-id="${episode.id}">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="episode-content">
                    <h3 class="episode-title">${episode.title}</h3>
                    <p class="episode-description">${episode.description}</p>
                    <div class="episode-meta">
                        <span>${episode.date}</span>
                        <span>${episode.duration}</span>
                    </div>
                    ${!isHomepage ? `<button class="btn btn-secondary view-episode-btn" data-id="${episode.id}" style="margin-top: 15px; width: 100%;">View Episode</button>` : ''}
                </div>
            `;
            
            return card;
        }

        // Setup event listeners
        function setupEventListeners() {
            // Navigation
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = link.getAttribute('data-page');
                    navigateToPage(pageId);
                    closeMobileMenu();
                });
            });

            // Mobile menu
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);

            // Episode play buttons (delegated)
            document.addEventListener('click', (e) => {
                // Play button
                if (e.target.closest('.play-btn')) {
                    const playBtn = e.target.closest('.play-btn');
                    const episodeId = parseInt(playBtn.dataset.id);
                    playEpisode(episodeId);
                    
                    // If we're not on the single episode page, navigate to it
                    const currentPage = document.querySelector('.page.active').id;
                    if (currentPage !== 'single-episode') {
                        navigateToPage('single-episode');
                        loadSingleEpisode(episodeId);
                    }
                }
                
                // View episode button
                if (e.target.closest('.view-episode-btn')) {
                    const viewBtn = e.target.closest('.view-episode-btn');
                    const episodeId = parseInt(viewBtn.dataset.id);
                    navigateToPage('single-episode');
                    loadSingleEpisode(episodeId);
                }
                
                // Episode card click (for single episode page)
                if (e.target.closest('.episode-page-card') && !e.target.closest('.play-btn') && !e.target.closest('.view-episode-btn')) {
                    const card = e.target.closest('.episode-page-card');
                    const episodeId = parseInt(card.dataset.id);
                    navigateToPage('single-episode');
                    loadSingleEpisode(episodeId);
                }
            });

            // Audio player controls
            playBtn.addEventListener('click', togglePlayPause);
            prevBtn.addEventListener('click', playPreviousEpisode);
            nextBtn.addEventListener('click', playNextEpisode);
            progressContainer.addEventListener('click', setProgress);

            // Large audio player controls
            largePlayBtn.addEventListener('click', toggleLargePlayPause);
            largePrevBtn.addEventListener('click', playPreviousEpisode);
            largeNextBtn.addEventListener('click', playNextEpisode);
            largeProgressContainer.addEventListener('click', setLargeProgress);

            // Audio events
            audioElement.addEventListener('timeupdate', updateProgress);
            audioElement.addEventListener('loadedmetadata', updateDuration);
            audioElement.addEventListener('ended', playNextEpisode);
            
            largeAudioElement.addEventListener('timeupdate', updateLargeProgress);
            largeAudioElement.addEventListener('loadedmetadata', updateLargeDuration);
            largeAudioElement.addEventListener('ended', playNextEpisode);
        }

        // Setup audio player
        function setupAudioPlayer() {
            // Set initial episode
            if (episodes.length > 0) {
                currentEpisodeIndex = 0;
                loadEpisodeIntoPlayer(episodes[0]);
            }
        }

        // Navigate to page
        function navigateToPage(pageId) {
            // Update active page
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('active');
                }
            });
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // If navigating to single episode page, load the first episode by default
            if (pageId === 'single-episode' && !singleEpisodeTitle.textContent) {
                loadSingleEpisode(episodes[0].id);
            }
        }

        // Toggle mobile menu
        function toggleMobileMenu() {
            mainNav.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }

        // Close mobile menu
        function closeMobileMenu() {
            mainNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }

        // Play episode by ID
        function playEpisode(episodeId) {
            const episodeIndex = episodes.findIndex(ep => ep.id === episodeId);
            if (episodeIndex !== -1) {
                currentEpisodeIndex = episodeIndex;
                loadEpisodeIntoPlayer(episodes[episodeIndex]);
                loadSingleEpisode(episodeId);
                playAudio();
            }
        }

        // Load episode into player
        function loadEpisodeIntoPlayer(episode) {
            // Update player UI
            playerTitle.textContent = episode.title;
            largePlayerTitle.textContent = episode.title;
            
            // Set audio source
            audioElement.src = episode.audioUrl;
            largeAudioElement.src = episode.audioUrl;
            
            // Show player if hidden
            audioPlayer.style.display = 'flex';
            
            // Reset progress
            progressBar.style.width = '0%';
            largeProgressBar.style.width = '0%';
            currentTimeEl.textContent = '0:00';
            largeCurrentTime.textContent = '0:00';
            
            // Update play button state
            updatePlayButton();
        }

        // Load single episode page
        function loadSingleEpisode(episodeId) {
            const episode = episodes.find(ep => ep.id === episodeId);
            if (!episode) return;
            
            // Update UI
            singleEpisodeTitle.textContent = episode.title;
            singleEpisodeDescription.textContent = episode.description;
            singleEpisodeDate.textContent = episode.date;
            singleEpisodeDuration.textContent = episode.duration;
            singleEpisodeImage.src = episode.imageUrl;
            singleEpisodeImage.alt = episode.title;
            
            // Update show notes
            showNotes.innerHTML = '';
            episode.showNotes.forEach(note => {
                const li = document.createElement('li');
                li.textContent = note;
                showNotes.appendChild(li);
            });
            
            // Update player if this episode is not currently playing
            if (currentEpisodeIndex !== episodes.findIndex(ep => ep.id === episodeId)) {
                currentEpisodeIndex = episodes.findIndex(ep => ep.id === episodeId);
                loadEpisodeIntoPlayer(episode);
            }
        }

        // Play audio
        function playAudio() {
            const playPromise = audioElement.play();
            const largePlayPromise = largeAudioElement.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isPlaying = true;
                    updatePlayButton();
                }).catch(error => {
                    console.log("Audio play failed:", error);
                });
            }
            
            if (largePlayPromise !== undefined) {
                largePlayPromise.then(() => {
                    isPlaying = true;
                    updatePlayButton();
                }).catch(error => {
                    console.log("Large audio play failed:", error);
                });
            }
        }

        // Pause audio
        function pauseAudio() {
            audioElement.pause();
            largeAudioElement.pause();
            isPlaying = false;
            updatePlayButton();
        }

        // Toggle play/pause
        function togglePlayPause() {
            if (isPlaying) {
                pauseAudio();
            } else {
                playAudio();
            }
        }

        // Toggle large player play/pause
        function toggleLargePlayPause() {
            if (isPlaying) {
                pauseAudio();
            } else {
                playAudio();
            }
        }

        // Update play button
        function updatePlayButton() {
            const playIcon = playBtn.querySelector('i');
            const largePlayIcon = largePlayBtn.querySelector('i');
            
            if (isPlaying) {
                playIcon.classList.remove('fa-play');
                playIcon.classList.add('fa-pause');
                largePlayIcon.classList.remove('fa-play');
                largePlayIcon.classList.add('fa-pause');
            } else {
                playIcon.classList.remove('fa-pause');
                playIcon.classList.add('fa-play');
                largePlayIcon.classList.remove('fa-pause');
                largePlayIcon.classList.add('fa-play');
            }
        }

        // Update progress bar
        function updateProgress() {
            const { currentTime, duration } = audioElement;
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            
            // Update time display
            currentTimeEl.textContent = formatTime(currentTime);
        }

        // Update large progress bar
        function updateLargeProgress() {
            const { currentTime, duration } = largeAudioElement;
            const progressPercent = (currentTime / duration) * 100;
            largeProgressBar.style.width = `${progressPercent}%`;
            
            // Update time display
            largeCurrentTime.textContent = formatTime(currentTime);
        }

        // Update duration
        function updateDuration() {
            durationEl.textContent = formatTime(audioElement.duration);
        }

        // Update large duration
        function updateLargeDuration() {
            largeDuration.textContent = formatTime(largeAudioElement.duration);
        }

        // Set progress on click
        function setProgress(e) {
            const width = this.clientWidth;
            const clickX = e.offsetX;
            const duration = audioElement.duration;
            
            audioElement.currentTime = (clickX / width) * duration;
            largeAudioElement.currentTime = (clickX / width) * duration;
        }

        // Set large progress on click
        function setLargeProgress(e) {
            const width = this.clientWidth;
            const clickX = e.offsetX;
            const duration = largeAudioElement.duration;
            
            audioElement.currentTime = (clickX / width) * duration;
            largeAudioElement.currentTime = (clickX / width) * duration;
        }

        // Play previous episode
        function playPreviousEpisode() {
            currentEpisodeIndex--;
            if (currentEpisodeIndex < 0) {
                currentEpisodeIndex = episodes.length - 1;
            }
            
            loadEpisodeIntoPlayer(episodes[currentEpisodeIndex]);
            loadSingleEpisode(episodes[currentEpisodeIndex].id);
            playAudio();
        }

        // Play next episode
        function playNextEpisode() {
            currentEpisodeIndex++;
            if (currentEpisodeIndex >= episodes.length) {
                currentEpisodeIndex = 0;
            }
            
            loadEpisodeIntoPlayer(episodes[currentEpisodeIndex]);
            loadSingleEpisode(episodes[currentEpisodeIndex].id);
            playAudio();
        }

        // Format time
        function formatTime(seconds) {
            if (isNaN(seconds)) return '0:00';
            
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }

        // Setup contact form
        function setupContactForm() {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Reset errors
                document.querySelectorAll('.error-message').forEach(error => {
                    error.style.display = 'none';
                });
                
                // Validate form
                let isValid = true;
                
                if (!nameInput.value.trim()) {
                    document.getElementById('nameError').style.display = 'block';
                    isValid = false;
                }
                
                if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
                    document.getElementById('emailError').style.display = 'block';
                    isValid = false;
                }
                
                if (!messageInput.value.trim()) {
                    document.getElementById('messageError').style.display = 'block';
                    isValid = false;
                }
                
                if (isValid) {
                    // In a real app, you would send the form data to a server here
                    // For demo, we'll just show a success message
                    successMessage.style.display = 'block';
                    contactForm.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);
                }
            });
        }

        // Setup share buttons
        function setupShareButtons() {
            const shareButtons = document.querySelectorAll('.share-btn');
            shareButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const buttonId = this.id;
                    
                    // Get current episode info
                    const currentEpisode = episodes[currentEpisodeIndex];
                    const shareUrl = window.location.origin + window.location.pathname + '#single-episode';
                    const shareText = `Check out "${currentEpisode.title}" on The Clarity Zone Podcast`;
                    
                    switch(buttonId) {
                        case 'shareTwitter':
                            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
                            break;
                        case 'shareFacebook':
                            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
                            break;
                        case 'shareLinkedin':
                            window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
                            break;
                        case 'shareCopy':
                            navigator.clipboard.writeText(shareUrl).then(() => {
                                const originalText = this.querySelector('span').textContent;
                                this.querySelector('span').textContent = 'Link copied!';
                                setTimeout(() => {
                                    this.querySelector('span').textContent = originalText;
                                }, 2000);
                            });
                            break;
                    }
                });
            });
        }

        // Setup navigation buttons
        function setupNavigationButtons() {
            const prevEpisodeBtn = document.getElementById('prevEpisodeBtn');
            const nextEpisodeBtn = document.getElementById('nextEpisodeBtn');
            
            prevEpisodeBtn.addEventListener('click', playPreviousEpisode);
            nextEpisodeBtn.addEventListener('click', playNextEpisode);
        }

        // Validate email
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);