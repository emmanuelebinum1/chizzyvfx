<script>
  import '../app.css';
  import { onMount } from 'svelte';

  export let onNavigate = null;

  function handleNavigate(e, path) {
    if (onNavigate) {
      onNavigate(path, e);
    }
  }

  // Theme Management (Light default like helloabdullah.com / Dark toggle)
  let isDarkMode = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark';

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }

  // Interactive Hero Role Tabs (helloabdullah.com signature, powered by PDF copy)
  let activeRole = 'editor';

  const roles = [
    {
      id: 'editor',
      label: 'Video Editor',
      tone: 'lavender',
      taglinePrefix: 'I edit for',
      taglineBold: 'retention and conversion.',
      taglineSuffix: 'When you need more, I also script, plan and repurpose, so you manage less.'
    },
    {
      id: 'lead',
      label: 'Lead Editor',
      tone: 'amber',
      taglinePrefix: 'Lead editor for brands in',
      taglineBold: 'Fashion, Tech, SaaS & Health',
      taglineSuffix: 'across the UK, Nigeria, the US and India.'
    },
    {
      id: 'systems',
      label: 'Content Systems',
      tone: 'sky',
      taglinePrefix: 'I ran daily repurposing systems delivering',
      taglineBold: '300+ pieces a month',
      taglineSuffix: 'across YouTube and Instagram.'
    }
  ];

  $: currentRole = roles.find((r) => r.id === activeRole) || roles[0];

  // Scroll-driven Hero Banner Scale (grows smoothly as user scrolls)
  let heroBannerScale = 0.84;
  let isScrolled = false;
  let activeSection = 'results';
  let isMobileMenuOpen = false;

  function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
  }

  function closeMobileMenu() {
    isMobileMenuOpen = false;
  }

  // Animated accelerating stat counters (triggered when #results enters view)
  let resultsEl = null;
  let statsAnimated = false;
  let statPieces = 0;
  let statYears = 0;
  let statCountries = 0;
  let statViews = 0;
  let statMonthly = 0;
  let statIgViews = 0;

  function runStatCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    const duration = 1500;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Accelerating ease-in curve (t^2.2) so numbers speed up to the exact figure
      const eased = Math.pow(t, 2.2);

      statPieces = Math.round(eased * 1000);
      statYears = Math.round(eased * 4);
      statCountries = Math.round(eased * 4);
      statViews = Math.round(eased * 27);
      statMonthly = Math.round(eased * 300);
      statIgViews = Math.round(eased * 200);

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        statPieces = 1000;
        statYears = 4;
        statCountries = 4;
        statViews = 27;
        statMonthly = 300;
        statIgViews = 200;
      }
    };

    requestAnimationFrame(tick);
  }

  // Hire Me on-page contact form state
  let hireName = '';
  let hireEmail = '';
  let hireProjectType = 'Short-form Reels / Ads';
  let hireCustomType = '';
  const hireProjectOptions = [
    'Short-form Reels / Ads',
    'SaaS / Product Demo',
    'VSL / Explainer',
    'Long-form YouTube Video',
    'Monthly Retainer / Full System',
    'Custom'
  ];
  let hireMessage = '';
  let isSendingHire = false;
  let hireSent = false;
  let hireError = '';

  async function handleHireSubmit(e) {
    if (e) e.preventDefault();
    hireError = '';

    if (!hireName.trim()) {
      hireError = 'Please enter your name.';
      return;
    }
    if (!hireEmail.trim() || !hireEmail.includes('@')) {
      hireError = 'Please enter a valid email address.';
      return;
    }
    if (!hireMessage.trim() || hireMessage.trim().length < 5) {
      hireError = 'Please share a few details about your project.';
      return;
    }

    const resolvedProjectType =
      hireProjectType === 'Custom'
        ? hireCustomType.trim() || 'Custom'
        : hireProjectType;

    isSendingHire = true;
    try {
      const response = await fetch('/api/hire-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: hireName.trim(),
          email: hireEmail.trim(),
          projectType: resolvedProjectType,
          message: hireMessage.trim()
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }
      hireSent = true;
      hireName = '';
      hireEmail = '';
      hireCustomType = '';
      hireMessage = '';
    } catch (err) {
      hireError = err.message || 'Could not send message. You can also email amaefulechizuruoke@gmail.com directly.';
    } finally {
      isSendingHire = false;
    }
  }

  // Copy Email Feedback in Footer
  let emailCopied = false;
  let footerVideoEl = null;
  let isFooterVideoMuted = true;

  function toggleFooterVideoMute() {
    isFooterVideoMuted = !isFooterVideoMuted;
    if (footerVideoEl) {
      footerVideoEl.muted = isFooterVideoMuted;
      if (!isFooterVideoMuted && footerVideoEl.paused) {
        footerVideoEl.play().catch(() => {});
      }
    }
  }
  async function copyEmail() {
    const email = 'amaefulechizuruoke@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    emailCopied = true;
    setTimeout(() => {
      emailCopied = false;
    }, 2400);
  }

  onMount(() => {
    isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark' || localStorage.getItem('theme') === 'dark';

    let rafPending = false;
    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const y = window.scrollY;
        isScrolled = y > 24;
        // Smoothly grow hero banner from 0.84 to 1.04 over the first 420px of scroll
        const progress = Math.min(1, Math.max(0, y / 420));
        heroBannerScale = 0.84 + progress * 0.2;

        const sections = ['results', 'case-study', 'skills', 'work', 'social'];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 180 && rect.bottom >= 180) {
              activeSection = id;
              break;
            }
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    let statsObserver = null;
    if (resultsEl && typeof IntersectionObserver !== 'undefined') {
      statsObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            runStatCounters();
            statsObserver.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      statsObserver.observe(resultsEl);
    } else {
      runStatCounters();
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (statsObserver) statsObserver.disconnect();
    };
  });

  // Active video category filter (matching PDF + new Ads category)
  let activeFilter = 'all';
  let expandedCards = {};

  function toggleCardDetails(id) {
    expandedCards = { ...expandedCards, [id]: !expandedCards[id] };
  }

  const filterCategories = [
    { id: 'all', label: 'All' },
    { id: 'shortform', label: 'Short-form Reels' },
    { id: 'ads', label: 'Ads' },
    { id: 'saas', label: 'SaaS' },
    { id: 'longform', label: 'Long-form Videos' },
    { id: 'vsl', label: 'VSLs' },
    { id: 'motion', label: 'Motion Design' },
    { id: 'explainer', label: 'Explainers' },
    { id: 'ai', label: 'AI Video' },
    { id: 'other', label: 'Others' }
  ];

  const videoProjects = [
    {
      id: 101,
      categories: ['shortform'],
      tone: 'amber',
      vertical: true,
      youtubeId: 'HYCsT4kRNnY',
      url: 'https://youtube.com/shorts/HYCsT4kRNnY?feature=share',
      label: 'Short-form Reel',
      title: 'Fathom Bag Edit',
      summary: "If you need a sleek brand edit content, this one's for you. The task was to edit a product launch video using the Red Flag, Green Flag content format as the primary engagement and hooking element, before revealing the product through a sleek transition at the end.",
      details: [
        "I was provided with multicamera footage (Cameras 1 and 2), B-rolls, the script, and the creative brief. Throughout the editing process, I ensured the video maintained the brand's visual identity, particularly its signature clay-brown color grading. The graphic animations, captions, sound design, transitions, typography, and text animations were all carefully designed to align with the brand's consistent, sleek, and premium aesthetic.",
        "The overall goal was to position the brand as a premium, high-end choice, and I ensured the final delivery reflected that. This is just one example of the several projects I worked on for the brand. Still thinking of working with me, view my next case study work."
      ]
    },
    {
      id: 102,
      categories: ['shortform', 'ads'],
      tone: 'amber',
      vertical: true,
      youtubeId: 'o0fm6npYEGk',
      url: 'https://youtube.com/shorts/o0fm6npYEGk?feature=share',
      label: 'Short-form Reel · Ads',
      title: 'TikTok Shop Affiliate Ads Campaign 1',
      summary: "If you're looking for a high-energy, talking-head short-form ad, this one's for you. The task was to turn the client's raw footage into an engaging ad for their TikTok Shop affiliate programme.",
      details: [
        "I was given a reference video, creative brief, and script to follow. My job was to bring everything together into an ad that holds attention and communicates the offer clearly.",
        "For me, the highlight of this project was the B-roll. And by B-roll, I'm talking graphics, pictures, text, stock footage, and basically anything visual outside the A-roll. This edit was quite intense because the client's raw footage covered multiple scenes, each requiring careful interpretation to match the script and tell the story properly.",
        "I used clean, well-paced cuts for the A-roll, with strategic zoom-ins and zoom-outs, motion graphics, and text animations to highlight key points and keep viewers watching.",
        "For the proof section, I used real pictures of the client's results instead of relying on stock images or videos. I wanted the audience to see actual results, not just generic visuals.",
        "Sound design and background music were another major highlight. The ad was structured into different phases: introducing the problem, building desire, presenting the solution, showing proof, and finally, delivering the call to action.",
        "One background track couldn't do justice to all these phases, so I used three different music tracks. The first introduced the ad and built momentum. The second created an emotional connection around the pain points and desired outcome, while the third brought the energy needed for the solution, proof, and call to action. I tied everything together with sound effects that matched the visuals and transitions.",
        "The deadline was 24 hours, and I delivered. That's another highlight of this project.",
        "The final result was a high-energy, engaging ad with a clear flow, strong visuals, and sound design that supported every stage of the message.",
        "This is what happens when editing meets marketing. You're not just putting clips together; you're thinking about the message, the audience, attention, and what gets people to take action. That's the difference between just editing a video and understanding what the video needs to achieve.",
        "If you want videos that combine strong editing with marketing strategy, you need me on your next project. Send me a DM. Check below for more proof of my work."
      ]
    },
    {
      id: 103,
      categories: ['saas', 'motion'],
      tone: 'lavender',
      youtubeId: 'qxo_RI_ahBs',
      url: 'https://youtu.be/qxo_RI_ahBs',
      label: 'SaaS · Motion Design',
      title: 'Learnable Product Launch Video',
      summary: 'No brief, no script, no reference. Just one instruction: "I need a launch video for my tech product." That\'s exactly what this project was about.',
      details: [
        "If you need a product launch or demo video, this one's for you.",
        "My process started with understanding the product and the brand's stage, identifying the core message, the problem the product solves, and how best to communicate its value.",
        "From there, I developed a script built around viewer retention and clear messaging. Once the script was approved, I moved into storyboarding, animation, sound design, and compositing.",
        "The result was more than just a well-edited video. The client got a launch asset that communicated the product clearly and served the purpose he had in mind, even though the project started with nothing more than a simple instruction.",
        "If you need someone who can take your product from an idea to a video that sells its value, you need me on your next project. Send me a DM. Check below for more proof of my work."
      ]
    },
    {
      id: 104,
      categories: ['shortform', 'ads'],
      tone: 'amber',
      vertical: true,
      youtubeId: 'U3iam-3kKd0',
      url: 'https://youtube.com/shorts/U3iam-3kKd0?feature=share',
      label: 'Short-form Reel · Ads',
      title: 'TikTok Shop Affiliate Ads Campaign',
      summary: "If you produce talking head studio shot content, this is for you. The task was to turn the client's raw footage into an engaging ad for their TikTok Shop affiliate program.",
      details: [
        "I was given a reference video, creative brief, and script to follow, and my job was to make the ad engaging enough to hold attention and communicate the offer clearly.",
        "I used clean, well-paced cuts for the A-roll, with strategic zoom-ins and zoom-outs, motion graphics, and text animations to highlight key points and keep viewers watching.",
        "For the proof section, I used real pictures of the client's results instead of stock images or videos. This made the ad feel more authentic and gave viewers something real to connect with.",
        "I finished the edit with sound design and background music that complemented the visuals and kept the video engaging.",
        "The final result was a clean, engaging ad that followed the creative direction while keeping the focus on the product, the proof, and the offer. Still considering working with me? See my other proof of work."
      ]
    },
    {
      id: 105,
      categories: ['shortform', 'ads'],
      tone: 'amber',
      vertical: true,
      youtubeId: 'qGCsMSMs4rg',
      url: 'https://youtube.com/shorts/qGCsMSMs4rg?feature=share',
      label: 'Short-form Reel · Ads',
      title: 'Content Specialist Content',
      summary: 'This is one of my favourite personal projects. Everything from scripting and storytelling to editing and colour grading was handled by me.',
      details: [
        "The goal was simple: create a video that captures attention, tells a clear story, and gets the message across to the viewer.",
        "Every part of the video, from the script to the final edit, was done with the message in mind.",
        "If you want short-form videos that combine storytelling, strong editing, and creative direction, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 106,
      categories: ['saas', 'motion'],
      tone: 'lavender',
      youtubeId: 'DV9ULyfFAKw',
      url: 'https://youtu.be/DV9ULyfFAKw',
      label: 'SaaS · Motion Design',
      title: 'Linc Onboarding Video',
      summary: "If you need motion design for your software launch, digital product, or online course, this one's for you. I handled the scripting, storyboarding, editing, and sound design for this project.",
      details: [
        "The problem was that the brand's existing onboarding sequence wasn't converting as well as it should. The solution was to rethink how users were introduced to the product.",
        "I used outcome-driven messaging to show users what they would gain from completing each step, rather than simply telling them what to do. I also created a welcome motion video to set expectations and give users a clear idea of what questions to expect as they moved through the onboarding process.",
        "The goal was to make the onboarding experience clearer, more engaging, and focused on getting users to take action.",
        "This is how I approach editing: it's not just about making videos look good. It's about storytelling, understanding the problem, and creating videos that solve it.",
        "If you need someone who understands both the creative and strategic side of video, you definitely need me on your team. Send me a DM."
      ]
    },
    {
      id: 107,
      categories: ['vsl', 'explainer'],
      tone: 'mint',
      youtubeId: 'BiM5rJ5HMvM',
      url: 'https://youtu.be/BiM5rJ5HMvM',
      label: 'VSL · Explainer',
      title: 'Forex Onboarding VSL',
      summary: 'No footage, no creative brief, just a script. That was all I was given. The task was to create a high-converting VSL for an automated AI bot trading brand.',
      details: [
        "I handled the entire production, using AI tools to create a talking avatar for the video.",
        "I started by generating an AI avatar that matched the brand's blue visual identity. From there, I handled video generation, voice and lip-syncing, A-roll editing, motion graphics, and text animations.",
        "Since this was a VSL designed to move viewers closer to making a purchase, I didn't want it to feel like just another promotional video. I used live trading dashboard data to communicate the product's value and give viewers something tangible to look at.",
        "Another important decision was avoiding generic stock footage. The brand needed to communicate professionalism and quality, so every visual choice had to support that positioning.",
        "A quick tip: If you're positioning a brand as premium, be intentional about the visuals you use. Generic stock footage can easily take away from the quality you're trying to communicate.",
        "And this was the final result. If you need a VSL, explainer, AI-generated video, product demo, or long-form and short-form content, you need me on your project."
      ]
    },
    {
      id: 108,
      categories: ['shortform', 'ai', 'ads'],
      tone: 'sky',
      vertical: true,
      youtubeId: 'byHGYmPos4Y',
      url: 'https://youtu.be/byHGYmPos4Y',
      label: 'Short-form Reel · AI Video',
      title: 'AI Podcast Ads',
      summary: "The task was to turn my client's image into a talking-head AI replica, placing them in a podcast studio alongside a host. I was provided with the creative brief, script, and reference style, and this was the final outcome.",
      details: [
        "The process involved generating the AI avatar, creating a multi-camera podcast scene, video generation, A-roll cuts, B-rolls, and sound design.",
        "One of the biggest highlights of this project was the realism. From the studio setup to the camera angles and the final output, the goal was to make the AI-generated video feel as natural as possible. And I delivered.",
        "AI isn't here just to replace existing workflows. It can make production faster, open up new creative possibilities, and help brands create content that would otherwise require a full production setup.",
        "If you're a founder looking to explore AI video production or you need clean, engaging, high-retention edits like this, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 109,
      categories: ['vsl', 'longform'],
      tone: 'mint',
      youtubeId: '9TD0GZrjj0w',
      url: 'https://youtu.be/9TD0GZrjj0w',
      label: 'VSL · Long-form',
      title: 'Content Repurposing',
      summary: 'This is one of my favourite projects. The goal was to create a high-converting VSL designed to drive conversions.',
      details: [
        "One thing worth understanding about VSLs is that they're built for business, not hyper edits or chasing retention at all costs. You're not creating content for a brainrot audience. You're speaking to people who have a specific problem and are actively looking for a solution.",
        "That changes how you approach the edit.",
        "The pacing, sound design, graphics, and animations need to serve the message rather than compete with it. Everything has to feel intentional, clear, and easy to follow without overwhelming the viewer.",
        "That was the editing principle I followed throughout this project, and this was the final outcome. If you need a VSL that does more than look good, one that communicates your offer, speaks to your audience's pain points, and moves them towards a buying decision, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 8,
      categories: ['saas', 'motion'],
      tone: 'sky',
      youtubeId: '9fBqXX94hxY',
      url: 'https://youtu.be/9fBqXX94hxY',
      label: 'SaaS · Motion Design',
      title: 'ShopBot Product Demo',
      summary: 'The goal was to create a product demo video that clearly shows how ShopBot works, what it does, and how it helps businesses manage customer conversations and drive more sales.',
      details: [
        "I focused on breaking down the product's features into simple, easy-to-follow visuals using motion design, screen recordings, text animations, and sound design.",
        "The idea was to move beyond simply showing software features and instead demonstrate what users can actually do with the product and the value they get from using it.",
        "If you need a SaaS product demo that makes your software easy to understand and shows potential customers why they need it, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 6,
      categories: ['vsl', 'explainer', 'saas'],
      tone: 'mint',
      youtubeId: '5V22yQtxiKI',
      url: 'https://youtu.be/5V22yQtxiKI',
      label: 'VSL · Explainer',
      title: 'Onboarding VSL',
      summary: 'The goal was to create an onboarding VSL that walks new users through the product, explains what to expect, and gets them ready to take the next steps.',
      details: [
        "I approached the video with a focus on clear messaging, storytelling, and visual communication. Through carefully paced editing, motion graphics, text animations, and sound design, I made sure every section communicated its message without overwhelming the viewer.",
        "The idea was simple: don't just tell users what to do. Show them why each step matters and what they stand to gain from completing it.",
        "If your product needs an onboarding video that gets users up to speed, sets clear expectations, and helps them take action, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 4,
      categories: ['longform', 'motion', 'explainer'],
      tone: 'lavender',
      youtubeId: 'Li-2UWQIb-U',
      url: 'https://youtu.be/Li-2UWQIb-U',
      label: 'Long-form · Motion Design',
      title: 'VPS Long-form Content',
      summary: 'This was a faceless long-form video, which meant the entire visual experience had to be built around motion graphics from start to finish.',
      details: [
        "I followed the brand's blue visual identity throughout the video, using motion graphics, text animations, and visual elements to communicate the message and keep the content engaging.",
        "Unlike projects where you have talking-head footage or B-roll to work with, this required building almost every visual from scratch. It wasn't the easiest project, but I got it done and delivered.",
        "If you need long-form videos that go beyond basic cuts and stock footage, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 110,
      categories: ['longform', 'motion'],
      tone: 'lavender',
      youtubeId: 'LB0M9PH5f78',
      url: 'https://youtu.be/LB0M9PH5f78',
      label: 'Long-form · Motion Design',
      title: 'Attention Long-form Content',
      summary: 'The goal was to create an engaging long-form video around the concept of attention and communicate the ideas in a way that was easy to follow.',
      details: [
        "I used real footage of Alex Hormozi and Naval Ravikant to support the storytelling, bringing their perspectives into the narrative. I also created custom motion graphics to explain key points, simplify ideas, and give the viewer a better visual understanding of the message.",
        "Sound design played an important role too, helping the visuals flow naturally and giving different sections the right feel.",
        "The result was a long-form video that combined real-world footage, custom graphics, storytelling, and sound design to keep the message clear and engaging.",
        "If you need long-form content that combines strong storytelling, custom motion graphics, and intentional editing, you need me on your next project. Send me a DM."
      ]
    },
    {
      id: 1,
      categories: ['shortform', 'saas'],
      tone: 'amber',
      driveId: '12M0Geragz_zyjyR705OApi_1V4o8l-iB',
      url: 'https://drive.google.com/file/d/12M0Geragz_zyjyR705OApi_1V4o8l-iB/view',
      label: 'Short-form',
      title: 'Hook & Retention Reel',
      summary: 'Fast-paced edit built around a strong hook and tight pacing.'
    },
    {
      id: 2,
      categories: ['saas', 'shortform'],
      tone: 'amber',
      driveId: '1i1qqb6ZoZpEk5nkoIs33bea3Bm-DLu5k',
      url: 'https://drive.google.com/file/d/1i1qqb6ZoZpEk5nkoIs33bea3Bm-DLu5k/view',
      label: 'SaaS',
      title: 'Dynamic Social Edit',
      summary: 'Scroll-stopping visual pacing with kinetic text animation and seamless sound design.'
    },
    {
      id: 3,
      categories: ['shortform'],
      tone: 'amber',
      driveId: '10rbWvbVj8Ll1lVF90GHvoLIAjqkyg4Yv',
      url: 'https://drive.google.com/file/d/10rbWvbVj8Ll1lVF90GHvoLIAjqkyg4Yv/view',
      label: 'Short-form Reels',
      title: 'Viral Short-form Concept',
      summary: 'Punchy transitions and rhythmic cuts optimized for Instagram Reels and TikTok.'
    },
    {
      id: 7,
      categories: ['saas', 'motion'],
      tone: 'lavender',
      driveId: '1NQK4x6I0pmN1q_fzRJGzXMWXfXvU9ZY_',
      url: 'https://drive.google.com/file/d/1NQK4x6I0pmN1q_fzRJGzXMWXfXvU9ZY_/view',
      label: 'Motion Design',
      title: 'Learnable Full Composition',
      summary: 'Comprehensive motion sequence blending 3D assets, UI elements, and branded motion.'
    },
    {
      id: 9,
      categories: ['longform', 'explainer'],
      tone: 'sky',
      youtubeId: 'iOw7PYt4OD8',
      url: 'https://youtube.com/@cashpracticesolution?si=TrferiFxA1oF7wkl',
      label: 'Long-form Videos',
      title: 'Cash Practice Solution — AI in Healthcare',
      summary: 'Comprehensive video essay and breakdown detailing AI systems and modern practice workflows.'
    }
  ];

  $: filteredVideos = activeFilter === 'all'
    ? videoProjects
    : videoProjects.filter((p) => p.categories.includes(activeFilter));

  $: filteredVerticalVideos = filteredVideos.filter((v) => v.vertical);
  $: filteredLandscapeVideos = filteredVideos.filter((v) => !v.vertical);

  const marqueeItems = [
    'Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Color Grading',
    'Sound Design',
    'Motion Design',
    'Kinetic Typography',
    'Retention Pacing'
  ];
</script>

<div class="ha-page">
  <!-- Dynamic Apple Blue Wave Background (matching Content Strategist, Optin & Training) -->
  <div class="apple-bg-container" aria-hidden="true">
    <div class="apple-bg-image"></div>
    <div class="apple-bg-overlay"></div>
  </div>

  <!-- FIXED TOP NAVIGATION (helloabdullah.com style) -->
  <header class="ha-header" class:scrolled={isScrolled}>
    <div class="ha-header-inner">
      <!-- Left: Monogram + Chizzy. -->
      <a href="/" class="ha-brand" on:click={(e) => handleNavigate(e, '/')}>
        <span class="ha-monogram" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <path d="M22.5 9.5C20.5 7.2 17.8 6 14.8 6C9.4 6 5.5 10.2 5.5 16C5.5 21.8 9.4 26 14.8 26C18.1 26 20.8 24.5 22.8 22" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="24.5" cy="16" r="2.5" fill="currentColor"/>
          </svg>
        </span>
        <span class="ha-brand-name">Chizzy.</span>
      </a>

      <!-- Center: Soft Pill Navigation -->
      <nav class="ha-pill-nav" aria-label="Primary navigation">
        <a href="#results" class="ha-nav-link" class:active={activeSection === 'results'}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
            <polyline points="16 7 22 7 22 13"></polyline>
          </svg>
          <span>Results</span>
        </a>
        <a href="#case-study" class="ha-nav-link" class:active={activeSection === 'case-study'}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"></path>
          </svg>
          <span>Case Study</span>
        </a>
        <a href="#skills" class="ha-nav-link" class:active={activeSection === 'skills'}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
          <span>Skills</span>
        </a>
        <a href="#work" class="ha-nav-link" class:active={activeSection === 'work'}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="23 7 16 12 23 17 23 7"></polygon>
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
          </svg>
          <span>My Work</span>
        </a>
        <a href="#social" class="ha-nav-link" class:active={activeSection === 'social'}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <span>Social</span>
        </a>
      </nav>

      <!-- Right: Circular Dark Theme Toggle + Follow @chizzyvfx Pill -->
      <div class="ha-header-actions">
        <button
          type="button"
          class="ha-icon-circle"
          on:click={toggleTheme}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {#if isDarkMode}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          {:else}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          {/if}
        </button>

        <!-- Mobile Hamburger Menu Toggle -->
        <button
          type="button"
          class="ha-menu-toggle"
          on:click={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {#if isMobileMenuOpen}
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          {:else}
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="4" y1="7" x2="20" y2="7"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="17" x2="20" y2="17"></line>
            </svg>
          {/if}
        </button>
      </div>
    </div>

    <!-- Retractable Mobile Navigation Menu -->
    {#if isMobileMenuOpen}
      <div class="ha-mobile-drawer">
        <nav class="ha-mobile-nav" aria-label="Mobile navigation">
          <a
            href="/"
            class="ha-mobile-link"
            on:click={(e) => { e.preventDefault(); closeMobileMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            Home
          </a>
          <a href="#work" class="ha-mobile-link" class:active={activeSection === 'work'} on:click={closeMobileMenu}>Works</a>
          <a href="#hire-form" class="ha-mobile-link" on:click={closeMobileMenu}>Hire Me</a>
          <a href="#social" class="ha-mobile-link" class:active={activeSection === 'social'} on:click={closeMobileMenu}>Socials</a>
        </nav>
      </div>
    {/if}
  </header>

  <main>
    <!-- 1. HERO SECTION (#FFFFFF) -->
    <section class="ha-hero">
      <div class="ha-hero-content">
        <p class="ha-greeting">
          <span class="wave-hand" aria-hidden="true">👋</span>
          <span>I AM A</span>
        </p>

        <h1 class="ha-hero-title">
          <span class="title-light">Video editor who</span>
          <span class="title-bold">makes your content work harder.</span>
        </h1>

        <!-- Interactive Expanding Pastel Role Tabs -->
        <div class="ha-role-tabs" role="tablist" aria-label="Specialties">
          {#each roles as role}
            <button
              type="button"
              role="tab"
              aria-selected={activeRole === role.id}
              class="ha-role-tab tone-{role.tone}"
              class:expanded={activeRole === role.id}
              on:click={() => (activeRole = role.id)}
              title={role.label}
            >
              <span class="role-icon" aria-hidden="true">
                {#if role.id === 'editor'}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                  </svg>
                {:else if role.id === 'lead'}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                {:else}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"></path>
                  </svg>
                {/if}
              </span>
              {#if activeRole === role.id}
                <span class="role-label">{role.label}</span>
              {/if}
            </button>
          {/each}
        </div>

        <p class="ha-hero-tagline">
          {currentRole.taglinePrefix} <strong>{currentRole.taglineBold}</strong> {currentRole.taglineSuffix}
        </p>

        <div class="ha-hero-cta-row">
          <a
            href="#hire-form"
            class="ha-btn-primary"
          >
            <span>Hire me as an editor</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>

          <a href="#work" class="ha-btn-outline">
            <span>See my work</span>
          </a>
        </div>
      </div>

      <!-- Scroll-Expanding Hero Banner Showcase -->
      <div class="ha-hero-banner-stage">
        <div
          class="ha-hero-banner-frame"
          style="transform: scale({heroBannerScale});"
        >
          <img
            src="/hero-banner.jpg"
            alt="Chizzy — Hire a Video Editor"
            class="ha-hero-banner-img"
          />
        </div>
      </div>
    </section>

    <!-- 2. TRACK RECORD, INDUSTRIES & RESULTS (#F7F7F7) -->
    <section id="results" class="ha-band ha-band-alt" bind:this={resultsEl}>
      <div class="ha-container">
        <div class="ha-proof-bento">
          <!-- Card 1: Core Experience Stats -->
          <div class="ha-proof-card">
            <span class="ha-eyebrow-label">TRACK RECORD</span>
            <div class="ha-stat-trio">
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statPieces}+</span>
                <span class="ha-stat-cap">Edited Pieces</span>
              </div>
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statYears} yrs</span>
                <span class="ha-stat-cap">Editing Experience</span>
              </div>
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statCountries}</span>
                <span class="ha-stat-cap">Client Countries</span>
              </div>
            </div>
          </div>

          <!-- Card 2: Lead Editor for Brands In -->
          <div class="ha-proof-card">
            <span class="ha-eyebrow-label">LEAD EDITOR FOR BRANDS IN</span>
            <div class="ha-industry-pills">
              <span class="ha-cat-pill pill-lavender">Fashion</span>
              <span class="ha-cat-pill pill-sky">Tech</span>
              <span class="ha-cat-pill pill-amber">SaaS</span>
              <span class="ha-cat-pill pill-mint">Health</span>
            </div>
            <p class="ha-proof-note">Clients in the UK, Nigeria, the US and India.</p>
          </div>

          <!-- Card 3: Results -->
          <div class="ha-proof-card">
            <span class="ha-eyebrow-label">RESULTS</span>
            <div class="ha-stat-trio">
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statViews}K</span>
                <span class="ha-stat-cap">Views On One Esprē Edit</span>
              </div>
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statMonthly}+</span>
                <span class="ha-stat-cap">Pieces A Month, Esprē</span>
              </div>
              <div class="ha-stat-col">
                <span class="ha-stat-big">{statIgViews}K+</span>
                <span class="ha-stat-cap">Views Across All Social Platforms For Esprē</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FEATURED CASE STUDY (#FFFFFF) -->
    <section id="case-study" class="ha-band ha-band-white">
      <div class="ha-container">
        <div class="ha-case-card">
          <a
            href="https://youtu.be/iOw7PYt4OD8?si=rhkJrJk3RJNVueym"
            target="_blank"
            rel="noopener noreferrer"
            class="ha-case-media"
            aria-label="Watch the Esprē Health YouTube video"
          >
            <img src="/espre-youtube.jpg" alt="Esprē Health repurposing system showcase" />
            <div class="ha-case-media-scrim"></div>
            <span class="ha-case-play-btn" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4"></polygon>
              </svg>
            </span>
            <span class="ha-case-media-tag">Esprē Health &bull; 27K Views</span>
          </a>

          <div class="ha-case-body">
            <span class="ha-cat-pill pill-sky">FEATURED CASE STUDY</span>
            <h2 class="ha-case-title">I ran Esprē Health's daily repurposing system</h2>
            <p class="ha-case-desc">
              I edited and posted 300+ repurposed pieces a month across YouTube and Instagram. One of them reached 27K views.
            </p>
            <div class="ha-case-links">
              <a
                href="https://www.instagram.com/reel/Dd9IwadFZq9/?bqrl=MXA1M3ZiNTdscmdrNg=="
                target="_blank"
                rel="noopener noreferrer"
                class="ha-btn-primary"
              >
                <span>Watch the reel &rarr;</span>
              </a>
              <a
                href="/content-strategist#work"
                class="ha-btn-outline"
                on:click={(e) => handleNavigate(e, '/content-strategist#work')}
              >
                <span>See the full system I used for them &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. EDITING SKILLS & CAPABILITIES HUB (#F7F7F7) -->
    <section id="skills" class="ha-band ha-band-alt">
      <div class="ha-container">
        <div class="ha-tools-hub">
          <!-- Top Cluster: Editing Software -->
          <div class="ha-tool-cluster">
            <span class="ha-cluster-pill pill-sky">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              <span>Editing Stack</span>
            </span>
            <div class="ha-skill-chips">
              <span class="ha-skill-chip">Premiere Pro</span>
              <span class="ha-skill-chip">After Effects</span>
              <span class="ha-skill-chip">DaVinci Resolve</span>
            </div>
          </div>

          <!-- Middle Row: Left Cluster + Center Heading + Right Cluster -->
          <div class="ha-tools-middle">
            <!-- Left Cluster: Visuals & Motion -->
            <div class="ha-tool-cluster">
              <span class="ha-cluster-pill pill-lavender">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"></path>
                </svg>
                <span>Motion &amp; Type</span>
              </span>
              <div class="ha-skill-chips">
                <span class="ha-skill-chip">Motion design</span>
                <span class="ha-skill-chip">Kinetic typography</span>
              </div>
            </div>

            <!-- Center Title -->
            <div class="ha-tools-center">
              <span class="ha-eyebrow-label">EDITING SKILLS</span>
              <h2 class="ha-h2">Hire me as an editor.</h2>
              <p class="ha-subtitle">
                Every skill needed to take raw footage and turn it into high-retention, conversion-ready video.
              </p>
            </div>

            <!-- Right Cluster: Finish & Polish -->
            <div class="ha-tool-cluster">
              <div class="ha-skill-chips">
                <span class="ha-skill-chip">Color grading</span>
                <span class="ha-skill-chip">Sound design</span>
              </div>
              <span class="ha-cluster-pill pill-amber">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                </svg>
                <span>Polish &amp; Sound</span>
              </span>
            </div>
          </div>

          <!-- Bottom Cluster: Performance -->
          <div class="ha-tool-cluster">
            <div class="ha-skill-chips">
              <span class="ha-skill-chip">Retention pacing</span>
            </div>
            <span class="ha-cluster-pill pill-mint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
              <span>Conversion Focus</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. MY WORK / VIDEO SHOWCASE (#FFFFFF) -->
    <section id="work" class="ha-band ha-band-white">
      <div class="ha-container">
        <div class="ha-section-head">
          <h2 class="ha-h2">My work</h2>
          <p class="ha-subtitle">
            Short-form reels, long-form breakdowns, motion showcases, and SaaS onboarding VSLs.
          </p>

          <!-- Pill Category Filters (exact PDF categories) -->
          <div class="ha-filter-bar" role="tablist" aria-label="Filter video projects">
            {#each filterCategories as cat}
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                class="ha-filter-pill"
                class:active={activeFilter === cat.id}
                on:click={() => (activeFilter = cat.id)}
              >
                {cat.label}
              </button>
            {/each}
          </div>
        </div>

        <!-- 9:16 Vertical Reels & Shorts Grid (cleanly aligned, zero puzzle gaps) -->
        {#if filteredVerticalVideos.length > 0}
          <div class="ha-work-group-head">
            <span class="ha-eyebrow-label">SHORT-FORM REELS &amp; ADS (9:16)</span>
          </div>
          <div class="ha-vertical-grid">
            {#each filteredVerticalVideos as video (video.id)}
              <article class="ha-work-card ha-vertical-card">
                <div class="ha-video-frame is-vertical">
                  {#if video.driveId}
                    <iframe
                      src="https://drive.google.com/file/d/{video.driveId}/preview"
                      title={video.title}
                      allow="autoplay; fullscreen"
                      allowfullscreen
                      loading="lazy"
                    ></iframe>
                  {:else if video.youtubeId}
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/{video.youtubeId}?rel=0&modestbranding=1"
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen
                      loading="lazy"
                    ></iframe>
                  {/if}
                </div>

                <div class="ha-work-body">
                  <div class="ha-work-meta">
                    <span class="ha-cat-pill pill-{video.tone}">
                      {video.label}
                    </span>

                    {#if video.url}
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ha-ext-pill"
                        aria-label={`Open ${video.title}`}
                      >
                        <span>{video.driveId ? 'Drive' : 'YouTube'}</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    {/if}
                  </div>

                  <h3 class="ha-card-h3">{video.title}</h3>
                  <p class="ha-card-desc">{video.summary}</p>
                  {#if video.details && video.details.length}
                    {#if expandedCards[video.id]}
                      <div class="ha-card-details">
                        {#each video.details as para}
                          <p class="ha-card-desc">{para}</p>
                        {/each}
                      </div>
                    {/if}
                    <button
                      type="button"
                      class="ha-expand-btn"
                      on:click={() => toggleCardDetails(video.id)}
                    >
                      {expandedCards[video.id] ? 'Show less ↑' : 'Read full breakdown ↓'}
                    </button>
                  {/if}
                </div>
              </article>
            {/each}
          </div>
        {/if}

        <!-- 16:9 Widescreen Videos Grid (even 2-column rows) -->
        {#if filteredLandscapeVideos.length > 0}
          {#if filteredVerticalVideos.length > 0}
            <div class="ha-work-group-head ha-work-group-spaced">
              <span class="ha-eyebrow-label">SAAS, VSLS &amp; LONG-FORM (16:9)</span>
            </div>
          {/if}
          <div class="ha-work-grid">
            {#each filteredLandscapeVideos as video (video.id)}
              <article class="ha-work-card">
                <div class="ha-video-frame">
                  {#if video.driveId}
                    <iframe
                      src="https://drive.google.com/file/d/{video.driveId}/preview"
                      title={video.title}
                      allow="autoplay; fullscreen"
                      allowfullscreen
                      loading="lazy"
                    ></iframe>
                  {:else if video.youtubeId}
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/{video.youtubeId}?rel=0&modestbranding=1"
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen
                      loading="lazy"
                    ></iframe>
                  {/if}
                </div>

                <div class="ha-work-body">
                  <div class="ha-work-meta">
                    <span class="ha-cat-pill pill-{video.tone}">
                      {video.label}
                    </span>

                    {#if video.url}
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ha-ext-pill"
                        aria-label={`Open ${video.title}`}
                      >
                        <span>{video.driveId ? 'Drive' : 'YouTube'}</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    {/if}
                  </div>

                  <h3 class="ha-card-h3">{video.title}</h3>
                  <p class="ha-card-desc">{video.summary}</p>
                  {#if video.details && video.details.length}
                    {#if expandedCards[video.id]}
                      <div class="ha-card-details">
                        {#each video.details as para}
                          <p class="ha-card-desc">{para}</p>
                        {/each}
                      </div>
                    {/if}
                    <button
                      type="button"
                      class="ha-expand-btn"
                      on:click={() => toggleCardDetails(video.id)}
                    >
                      {expandedCards[video.id] ? 'Show less ↑' : 'Read full breakdown ↓'}
                    </button>
                  {/if}
                </div>
              </article>
            {/each}
          </div>
        {/if}

        <!-- EXTRAS, INCLUDED WHEN YOU NEED THEM Callout (from PDF) -->
        <div class="ha-extras-card">
          <div class="ha-extras-copy">
            <span class="ha-eyebrow-label">EXTRAS, INCLUDED WHEN YOU NEED THEM</span>
            <p class="ha-extras-list">
              Scripts and hooks &middot; content strategy &middot; repurposing long-form into shorts &middot; scheduling and posting
            </p>
          </div>
          <a
            href="/content-strategist"
            class="ha-btn-primary"
            on:click={(e) => handleNavigate(e, '/content-strategist')}
          >
            <span>Need the whole system? See how I run a content system &rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 5.5 HIRE ME AS AN EDITOR — ON-PAGE EMAIL FORM -->
    <section id="hire-form" class="ha-band ha-band-alt">
      <div class="ha-container">
        <div class="ha-hire-card">
          <div class="ha-hire-header">
            <span class="ha-eyebrow-label">HIRE ME AS AN EDITOR</span>
            <h2 class="ha-h2">Tell me about your project.</h2>
            <p class="ha-subtitle">
              Fill in your details below and it goes straight to my inbox at <strong>amaefulechizuruoke@gmail.com</strong>.
            </p>
          </div>

          {#if hireSent}
            <div class="ha-hire-success">
              <div class="ha-success-badge">✓</div>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. I'll review your project details and reply to your email shortly.</p>
              <button
                type="button"
                class="ha-btn-outline"
                on:click={() => (hireSent = false)}
              >
                Send another message
              </button>
            </div>
          {:else}
            <form class="ha-hire-form" on:submit|preventDefault={handleHireSubmit}>
              <div class="ha-form-row">
                <div class="ha-field">
                  <label for="hire-name">Your Name</label>
                  <input
                    id="hire-name"
                    type="text"
                    bind:value={hireName}
                    placeholder="e.g. Alex Morgan"
                    required
                    disabled={isSendingHire}
                  />
                </div>
                <div class="ha-field">
                  <label for="hire-email">Your Email</label>
                  <input
                    id="hire-email"
                    type="email"
                    bind:value={hireEmail}
                    placeholder="alex@brand.com"
                    required
                    disabled={isSendingHire}
                  />
                </div>
              </div>

              <div class="ha-field">
                <span class="ha-field-label" id="hire-type-label">What do you need edited?</span>
                <div class="ha-type-pills" role="radiogroup" aria-labelledby="hire-type-label">
                  {#each hireProjectOptions as opt}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={hireProjectType === opt}
                      class="ha-type-pill"
                      class:selected={hireProjectType === opt}
                      disabled={isSendingHire}
                      on:click={() => (hireProjectType = opt)}
                    >
                      {opt}
                    </button>
                  {/each}
                </div>
                {#if hireProjectType === 'Custom'}
                  <input
                    id="hire-custom-type"
                    type="text"
                    class="ha-custom-type-input"
                    bind:value={hireCustomType}
                    placeholder="Type what you need edited (e.g. Documentary, Podcast, Launch Film)..."
                    disabled={isSendingHire}
                  />
                {/if}
              </div>

              <div class="ha-field">
                <label for="hire-message">Project Details</label>
                <textarea
                  id="hire-message"
                  rows="4"
                  bind:value={hireMessage}
                  placeholder="Share your goals, timeline, reference links, or volume of videos..."
                  required
                  disabled={isSendingHire}
                ></textarea>
              </div>

              {#if hireError}
                <p class="ha-hire-error">{hireError}</p>
              {/if}

              <div class="ha-hire-submit-row">
                <button type="submit" class="ha-btn-primary" disabled={isSendingHire}>
                  <span>{isSendingHire ? 'Sending...' : 'Send Inquiry →'}</span>
                </button>
                <a href="mailto:amaefulechizuruoke@gmail.com" class="ha-direct-mail-link">
                  Or email amaefulechizuruoke@gmail.com directly
                </a>
              </div>
            </form>
          {/if}
        </div>
      </div>
    </section>

    <!-- 6. INFINITE TEXT MARQUEE BAND -->
    <div class="ha-marquee-band" aria-hidden="true">
      <div class="ha-marquee-fade fade-left"></div>
      <div class="ha-marquee-fade fade-right"></div>
      <div class="ha-marquee-track">
        {#each [0, 1] as _copy}
          <div class="ha-marquee-group">
            {#each marqueeItems as item}
              <span class="ha-marquee-item">{item}</span>
              <svg class="ha-sparkle" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z"/>
              </svg>
            {/each}
          </div>
        {/each}
      </div>
    </div>

    <!-- 7. SOCIAL PORTFOLIO & DARK ROUNDED FOOTER CARD (#0D0F17) + SIDE VIDEO -->
    <footer id="social" class="ha-footer-outer">
      <div class="ha-container">
        <div class="ha-footer-showcase-grid">
          <div class="ha-footer-card">
          <div class="ha-footer-content">
            <span class="ha-footer-eyebrow">MY SOCIAL PAGE IS PART OF MY PORTFOLIO</span>
            <h2 class="ha-footer-h2">
              I share my editing process and workflows, and teach editors how to go pro.
            </h2>
            <p class="ha-footer-sub">
              Follow along for breakdowns, pacing teardowns, and behind-the-scenes timelines — or reach out directly to work together.
            </p>

            <div class="ha-footer-btns">
              <a
                href="https://www.instagram.com/chizzyvfx/"
                target="_blank"
                rel="noopener noreferrer"
                class="ha-btn-white"
              >
                <span>Follow @chizzyvfx</span>
              </a>

              <button type="button" class="ha-btn-dark-outline" on:click={copyEmail}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>{emailCopied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            <!-- Circular Social / Page Links -->
            <div class="ha-footer-socials">
              <a
                href="https://www.instagram.com/chizzyvfx/"
                target="_blank"
                rel="noopener noreferrer"
                class="ha-social-circle"
                aria-label="Instagram"
                title="Instagram @chizzyvfx"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="mailto:amaefulechizuruoke@gmail.com"
                class="ha-social-circle"
                aria-label="Email amaefulechizuruoke@gmail.com"
                title="Send Email to amaefulechizuruoke@gmail.com"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </a>
              <a
                href="/content-strategist"
                class="ha-social-circle"
                aria-label="Content System"
                title="Content Strategist Team"
                on:click={(e) => handleNavigate(e, '/content-strategist')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </a>
              <a
                href="/optin"
                class="ha-social-circle"
                aria-label="Free Content Blueprint"
                title="Free Content Blueprint"
                on:click={(e) => handleNavigate(e, '/optin')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </a>
            </div>

            <div class="ha-footer-nav">
              <a href="#results">Results</a>
              <span class="dot">&bull;</span>
              <a href="#case-study">Case Study</a>
              <span class="dot">&bull;</span>
              <a href="#skills">Skills</a>
              <span class="dot">&bull;</span>
              <a href="#work">My Work</a>
              <span class="dot">&bull;</span>
              <a href="/content-strategist" on:click={(e) => handleNavigate(e, '/content-strategist')}>Content System</a>
              <span class="dot">&bull;</span>
              <a href="/optin" on:click={(e) => handleNavigate(e, '/optin')}>Free Blueprint</a>
            </div>

            <div class="ha-footer-bottom">
              <span>Chizzy. &mdash; Video Editor</span>
              <span>&copy; 2026 ChizzyVFX. All rights reserved.</span>
            </div>
          </div>
        </div>

        <!-- Side Video Showcase (starts muted with unmute toggle) -->
        <div class="ha-footer-video-card">
          <video
            bind:this={footerVideoEl}
            src="/social-showcase.mp4"
            class="ha-footer-video"
            autoplay
            loop
            muted
            playsinline
          ></video>
          <button
            type="button"
            class="ha-video-mute-btn"
            on:click={toggleFooterVideoMute}
            aria-label={isFooterVideoMuted ? 'Unmute video' : 'Mute video'}
          >
            {#if isFooterVideoMuted}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
              </svg>
              <span>Unmute</span>
            {:else}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
              <span>Mute</span>
            {/if}
          </button>
        </div>
        </div>
      </div>
    </footer>
  </main>

  <!-- Floating Quick Connect Button (bottom-right like helloabdullah.com) -->
  <a
    href="#hire-form"
    class="ha-fab"
    aria-label="Hire Chizzy"
    title="Hire me as an editor"
  >
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  </a>
</div>

<style>
  /* =========================================================
     HELLOABDULLAH-INSPIRED EDITORIAL DESIGN SYSTEM
     Light default (#FFFFFF / #F7F7F7 / #0D0F17) + Dark mode
  ========================================================= */
  .ha-page {
    --ha-bg: transparent;
    --ha-bg-alt: rgba(240, 246, 255, 0.58);
    --ha-surface: rgba(255, 255, 255, 0.86);
    --ha-surface-muted: rgba(0, 113, 227, 0.07);
    --ha-ink: #1d1d1f;
    --ha-ink-card: #1d1d1f;
    --ha-muted: #5a6270;
    --ha-border: rgba(0, 113, 227, 0.14);
    --ha-nav-bg: rgba(255, 255, 255, 0.78);
    --ha-pill-bg: rgba(255, 255, 255, 0.76);
    --ha-pill-active: #ffffff;
    --ha-btn-bg: var(--accent-blue, #0071e3);
    --ha-btn-ink: #ffffff;

    --pastel-lavender: rgba(0, 113, 227, 0.11);
    --pastel-lavender-hover: rgba(0, 113, 227, 0.19);
    --pastel-amber: rgba(0, 113, 227, 0.08);
    --pastel-amber-hover: rgba(0, 113, 227, 0.16);
    --pastel-sky: rgba(0, 113, 227, 0.13);
    --pastel-sky-hover: rgba(0, 113, 227, 0.22);
    --pastel-mint: rgba(52, 199, 89, 0.13);

    --font-display: 'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-body: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

    position: relative;
    background-color: transparent;
    color: var(--ha-ink);
    font-family: var(--font-body);
    min-height: 100vh;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
  }

  :global([data-theme='dark']) .ha-page {
    --ha-bg: transparent;
    --ha-bg-alt: rgba(12, 18, 30, 0.56);
    --ha-surface: rgba(22, 26, 36, 0.82);
    --ha-surface-muted: rgba(41, 151, 255, 0.12);
    --ha-ink: #f5f5f7;
    --ha-ink-card: #f5f5f7;
    --ha-muted: #a1a1a6;
    --ha-border: rgba(41, 151, 255, 0.2);
    --ha-nav-bg: rgba(16, 20, 30, 0.78);
    --ha-pill-bg: rgba(26, 30, 42, 0.78);
    --ha-pill-active: rgba(41, 151, 255, 0.22);
    --ha-btn-bg: var(--accent-blue, #2997ff);
    --ha-btn-ink: #ffffff;

    --pastel-lavender: rgba(41, 151, 255, 0.18);
    --pastel-lavender-hover: rgba(41, 151, 255, 0.28);
    --pastel-amber: rgba(41, 151, 255, 0.14);
    --pastel-amber-hover: rgba(41, 151, 255, 0.24);
    --pastel-sky: rgba(41, 151, 255, 0.2);
    --pastel-sky-hover: rgba(41, 151, 255, 0.3);
    --pastel-mint: rgba(48, 209, 88, 0.16);
  }

  .ha-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 32px;
  }

  /* ========================
     FIXED HEADER
  ======================== */
  .ha-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 88px;
    z-index: 100;
    display: flex;
    align-items: center;
    background: transparent;
    transition: background-color 0.25s ease, box-shadow 0.25s ease, backdrop-filter 0.25s ease;
  }

  .ha-header.scrolled {
    background: var(--ha-nav-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.04);
  }

  .ha-header-inner {
    width: 100%;
    max-width: 1380px;
    margin: 0 auto;
    padding: 0 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .ha-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--ha-ink);
  }

  .ha-monogram {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ha-brand-name {
    font-family: var(--font-display);
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.03em;
  }

  .ha-pill-nav {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 6px;
    border-radius: 9999px;
    background: var(--ha-pill-bg);
  }

  .ha-nav-link {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 16px;
    border-radius: 9999px;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--ha-muted);
    white-space: nowrap;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .ha-nav-link:hover {
    color: var(--ha-ink);
  }

  .ha-nav-link.active {
    background: var(--ha-pill-active);
    color: var(--ha-ink);
    font-weight: 600;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  }

  .ha-header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .ha-icon-circle {
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: none;
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s ease;
  }

  .ha-icon-circle:hover {
    transform: scale(1.05);
  }

  /* Mobile Hamburger Toggle & Retractable Drawer */
  .ha-menu-toggle {
    display: none;
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: 1px solid var(--ha-border);
    background: var(--ha-pill-bg);
    color: var(--ha-ink);
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .ha-menu-toggle:hover {
    transform: scale(1.04);
  }

  .ha-mobile-drawer {
    position: absolute;
    top: 100%;
    left: 16px;
    right: 16px;
    margin-top: 8px;
    padding: 10px;
    border-radius: 20px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.16);
    animation: drawerDrop 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  :global([data-theme='dark']) .ha-mobile-drawer {
    background: #111827;
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.5);
  }

  @keyframes drawerDrop {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .ha-mobile-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .ha-mobile-link {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    border-radius: 12px;
    text-decoration: none;
    font-size: 0.94rem;
    font-weight: 500;
    color: var(--ha-ink);
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .ha-mobile-link:hover,
  .ha-mobile-link.active {
    background: var(--ha-surface-muted);
    color: var(--ha-btn-bg);
    font-weight: 600;
  }

  /* ========================
     1. HERO SECTION
  ======================== */
  .ha-hero {
    position: relative;
    min-height: 100svh;
    padding: 126px 24px 0;
    background: var(--ha-bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    text-align: center;
    overflow: hidden;
  }

  .ha-hero-content {
    max-width: 980px;
    margin: auto 0;
    padding-bottom: 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .ha-greeting {
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--ha-muted);
    margin: 0 0 14px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .wave-hand {
    display: inline-block;
    animation: wave 2.4s ease-in-out infinite;
    transform-origin: 70% 70%;
  }

  @keyframes wave {
    0%, 60%, 100% { transform: rotate(0deg); }
    15% { transform: rotate(14deg); }
    30% { transform: rotate(-8deg); }
    45% { transform: rotate(12deg); }
  }

  .ha-hero-title {
    font-family: var(--font-display);
    font-size: clamp(40px, 7.2vw, 92px);
    line-height: 1.03;
    letter-spacing: -0.045em;
    color: var(--ha-ink);
    margin: 0 0 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .title-light {
    font-weight: 500;
  }

  .title-bold {
    font-weight: 700;
  }

  /* Interactive Pastel Role Tabs */
  .ha-role-tabs {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 18px;
  }

  .ha-role-tab {
    height: 50px;
    min-width: 50px;
    padding: 0 15px;
    border-radius: 9999px;
    border: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    cursor: pointer;
    color: var(--ha-ink);
    font-family: var(--font-body);
    font-size: 0.95rem;
    font-weight: 600;
    transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ha-role-tab.expanded {
    padding: 0 22px;
  }

  .ha-role-tab.tone-amber { background: var(--pastel-amber); }
  .ha-role-tab.tone-amber:hover { background: var(--pastel-amber-hover); }
  .ha-role-tab.tone-lavender { background: var(--pastel-lavender); }
  .ha-role-tab.tone-lavender:hover { background: var(--pastel-lavender-hover); }
  .ha-role-tab.tone-sky { background: var(--pastel-sky); }
  .ha-role-tab.tone-sky:hover { background: var(--pastel-sky-hover); }

  .role-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ha-hero-tagline {
    font-size: clamp(1rem, 1.7vw, 1.15rem);
    color: var(--ha-muted);
    margin: 0 0 30px;
    max-width: 600px;
    line-height: 1.55;
  }

  .ha-hero-tagline strong {
    color: var(--ha-ink);
    font-weight: 600;
  }

  .ha-hero-cta-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* Buttons */
  .ha-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 52px;
    padding: 13px 28px;
    border-radius: 9999px;
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.3;
    text-align: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .ha-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  }

  .ha-btn-outline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 52px;
    padding: 13px 26px;
    border-radius: 9999px;
    background: var(--ha-surface);
    color: var(--ha-ink);
    border: 1px solid var(--ha-border);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.3;
    text-align: center;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }

  .ha-btn-outline:hover {
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    border-color: var(--ha-btn-bg);
    transform: translateY(-2px);
  }

  /* Scroll-Expanding Hero Banner Showcase */
  .ha-hero-banner-stage {
    width: 100%;
    max-width: 1120px;
    margin: 12px auto 0;
    padding: 0 16px 48px;
    display: flex;
    justify-content: center;
  }

  .ha-hero-banner-frame {
    width: 100%;
    border-radius: 28px;
    overflow: hidden;
    border: 1px solid var(--ha-border);
    box-shadow: 0 24px 64px rgba(0, 113, 227, 0.18), 0 8px 24px rgba(0, 0, 0, 0.14);
    transform-origin: center top;
    will-change: transform;
    transition: transform 0.08s linear;
    background: #060913;
  }

  .ha-hero-banner-img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }

  /* ========================
     ALTERNATING BANDS & HEADERS
  ======================== */
  .ha-band {
    padding: 96px 0;
  }

  .ha-band-white { background: transparent; }
  .ha-band-alt {
    background: var(--ha-bg-alt);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-top: 1px solid var(--ha-border);
    border-bottom: 1px solid var(--ha-border);
  }

  .ha-section-head {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 48px;
  }

  .ha-eyebrow-label {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ha-muted);
    margin-bottom: 14px;
  }

  .ha-h2 {
    font-family: var(--font-display);
    font-size: clamp(32px, 4.5vw, 52px);
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.035em;
    color: var(--ha-ink);
    margin: 0 0 14px;
  }

  .ha-subtitle {
    font-size: 1.02rem;
    line-height: 1.55;
    color: var(--ha-muted);
    margin: 0;
  }

  /* ========================
     2. PROOF BENTO (STATS, INDUSTRIES, RESULTS)
  ======================== */
  .ha-proof-bento {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .ha-proof-card {
    background: var(--ha-surface);
    border-radius: 32px;
    padding: 34px 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .ha-stat-trio {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-top: 8px;
  }

  .ha-stat-col {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .ha-stat-big {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 2.3vw, 2.15rem);
    font-weight: 700;
    letter-spacing: -0.04em;
    color: var(--ha-ink);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .ha-stat-cap {
    font-size: 0.82rem;
    line-height: 1.35;
    color: var(--ha-muted);
  }

  .ha-industry-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 6px 0 16px;
  }

  .ha-proof-note {
    font-size: 0.92rem;
    color: var(--ha-muted);
    margin: 0;
    line-height: 1.5;
  }

  /* ========================
     3. FEATURED CASE STUDY (LARGE PROMINENT VIDEO CARD)
  ======================== */
  .ha-case-card {
    background: var(--ha-surface);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--ha-border);
    border-radius: 36px;
    padding: 24px;
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    gap: 36px;
    align-items: center;
    box-shadow: 0 16px 44px rgba(0, 113, 227, 0.08);
  }

  .ha-case-media {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 24px;
    overflow: hidden;
    background: #060913;
    text-decoration: none;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.22);
  }

  .ha-case-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ha-case-media:hover img {
    transform: scale(1.04);
  }

  .ha-case-media-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(13, 15, 23, 0.1) 0%, rgba(13, 15, 23, 0.65) 100%);
  }

  .ha-case-play-btn {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #ffffff;
    color: #0d0f17;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-left: 3px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
    transition: transform 0.25s ease;
  }

  .ha-case-media:hover .ha-case-play-btn {
    transform: translate(-50%, -50%) scale(1.08);
  }

  .ha-case-media-tag {
    position: absolute;
    bottom: 16px;
    left: 16px;
    padding: 6px 14px;
    border-radius: 9999px;
    background: rgba(13, 15, 23, 0.72);
    backdrop-filter: blur(8px);
    color: #ffffff;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .ha-case-body {
    padding: 12px 12px 12px 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .ha-case-title {
    font-family: var(--font-display);
    font-size: clamp(28px, 3.2vw, 40px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: var(--ha-ink);
    margin: 0;
  }

  .ha-case-desc {
    font-size: 1.04rem;
    line-height: 1.6;
    color: var(--ha-muted);
    margin: 0;
  }

  .ha-case-links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
  }

  /* ========================
     4. EDITING SKILLS HUB
  ======================== */
  .ha-tools-hub {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 44px;
  }

  .ha-tools-middle {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr minmax(280px, 480px) 1fr;
    align-items: center;
    gap: 28px;
  }

  .ha-tools-center {
    text-align: center;
  }

  .ha-tool-cluster {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }

  .ha-cluster-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 18px;
    border-radius: 9999px;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--ha-ink);
  }

  .ha-skill-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  .ha-skill-chip {
    padding: 9px 18px;
    border-radius: 9999px;
    background: var(--ha-surface);
    border: 1px solid var(--ha-border);
    color: var(--ha-ink);
    font-size: 0.88rem;
    font-weight: 600;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
    transition: transform 0.2s ease;
  }

  .ha-skill-chip:hover {
    transform: translateY(-2px);
  }

  /* ========================
     5. MY WORK / VIDEOS
  ======================== */
  .ha-filter-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 28px;
  }

  .ha-filter-pill {
    padding: 9px 20px;
    border-radius: 9999px;
    border: 1px solid var(--ha-border);
    background: var(--ha-surface);
    color: var(--ha-muted);
    font-family: var(--font-body);
    font-size: 0.88rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .ha-filter-pill:hover {
    color: var(--ha-ink);
  }

  .ha-filter-pill.active {
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    border-color: var(--ha-btn-bg);
    font-weight: 600;
  }

  .ha-work-group-head {
    margin-bottom: 18px;
  }

  .ha-work-group-spaced {
    margin-top: 52px;
  }

  /* Centered Vertical 9:16 Grid — symmetrical even with odd counts */
  .ha-vertical-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    align-items: flex-start;
  }

  .ha-vertical-card {
    flex: 0 1 360px;
    width: 100%;
    max-width: 380px;
  }

  .ha-work-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    align-items: stretch;
  }

  .ha-work-card {
    background: var(--ha-bg-alt);
    border-radius: 28px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
  }

  .ha-work-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.06);
  }

  .ha-video-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 18px;
    overflow: hidden;
    background: #0d0f17;
  }

  .ha-video-frame.is-vertical {
    aspect-ratio: 9 / 16;
    width: 100%;
  }

  .ha-video-frame iframe {
    width: 100%;
    height: 100%;
    border: none;
    display: block;
  }

  .ha-work-body {
    padding: 0 6px 6px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ha-work-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .ha-cat-pill {
    display: inline-flex;
    align-items: center;
    padding: 5px 14px;
    border-radius: 9999px;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--ha-ink);
    width: fit-content;
  }

  .pill-lavender { background: var(--pastel-lavender); }
  .pill-amber { background: var(--pastel-amber); }
  .pill-sky { background: var(--pastel-sky); }
  .pill-mint { background: var(--pastel-mint); }

  .ha-ext-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    border-radius: 9999px;
    background: var(--ha-surface);
    color: var(--ha-ink);
    text-decoration: none;
    font-size: 0.78rem;
    font-weight: 600;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .ha-ext-pill:hover {
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
  }

  .ha-card-h3 {
    font-family: var(--font-body);
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--ha-ink-card);
    margin: 2px 0 0;
  }

  .ha-card-desc {
    font-size: 0.94rem;
    line-height: 1.55;
    color: var(--ha-muted);
    margin: 0;
  }

  .ha-card-details {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 6px;
    border-top: 1px solid var(--ha-border);
  }

  .ha-expand-btn {
    align-self: flex-start;
    margin-top: 4px;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--ha-btn-bg);
    font-family: var(--font-body);
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .ha-expand-btn:hover {
    opacity: 0.75;
  }

  /* Extras Callout Banner (high-contrast, glare-free) */
  .ha-extras-card {
    margin-top: 44px;
    padding: 36px 40px;
    border-radius: 32px;
    background: var(--ha-surface);
    border: 1px solid var(--ha-border);
    box-shadow: 0 10px 30px rgba(0, 113, 227, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 28px;
    flex-wrap: wrap;
  }

  .ha-extras-copy {
    max-width: 620px;
  }

  .ha-extras-list {
    font-family: var(--font-display);
    font-size: clamp(1.15rem, 2vw, 1.45rem);
    font-weight: 600;
    line-height: 1.4;
    color: var(--ha-ink);
    margin: 0;
  }

  /* ========================
     5.5 HIRE ME ON-PAGE FORM
  ======================== */
  .ha-hire-card {
    max-width: 780px;
    margin: 0 auto;
    background: var(--ha-surface);
    border: 1px solid var(--ha-border);
    border-radius: 36px;
    padding: 48px 44px;
    box-shadow: 0 18px 48px rgba(0, 113, 227, 0.08);
  }

  .ha-hire-header {
    text-align: center;
    margin-bottom: 34px;
  }

  .ha-hire-header strong {
    color: var(--ha-ink);
    font-weight: 600;
  }

  .ha-hire-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .ha-form-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }

  .ha-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ha-field label,
  .ha-field-label {
    font-size: 0.86rem;
    font-weight: 600;
    color: var(--ha-ink);
  }

  .ha-type-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .ha-type-pill {
    padding: 10px 18px;
    border-radius: 9999px;
    border: 1px solid var(--ha-border);
    background: var(--ha-bg-alt);
    color: var(--ha-muted);
    font-family: var(--font-body);
    font-size: 0.88rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .ha-type-pill:hover {
    color: var(--ha-ink);
    border-color: var(--ha-btn-bg);
  }

  .ha-type-pill.selected {
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    border-color: var(--ha-btn-bg);
    font-weight: 600;
    box-shadow: 0 4px 14px rgba(0, 113, 227, 0.28);
  }

  .ha-custom-type-input {
    margin-top: 8px;
  }

  .ha-field input,
  .ha-field textarea {
    width: 100%;
    padding: 13px 16px;
    border-radius: 14px;
    border: 1px solid var(--ha-border);
    background: var(--ha-bg-alt);
    color: var(--ha-ink);
    font-family: var(--font-body);
    font-size: 16px;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .ha-field textarea {
    resize: vertical;
    min-height: 112px;
  }

  .ha-field input:focus,
  .ha-field textarea:focus {
    border-color: var(--ha-btn-bg);
    box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.16);
  }

  .ha-hire-error {
    color: #ef4444;
    font-size: 0.9rem;
    font-weight: 500;
    margin: 0;
  }

  .ha-hire-submit-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 6px;
  }

  .ha-hire-submit-row button {
    border: none;
    cursor: pointer;
    font-family: var(--font-body);
  }

  .ha-direct-mail-link {
    font-size: 0.88rem;
    color: var(--ha-muted);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .ha-direct-mail-link:hover {
    color: var(--ha-ink);
  }

  .ha-hire-success {
    text-align: center;
    padding: 20px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .ha-success-badge {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: rgba(52, 199, 89, 0.16);
    color: #22c55e;
    font-size: 1.6rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ha-hire-success h3 {
    font-family: var(--font-display);
    font-size: 1.6rem;
    margin: 0;
    color: var(--ha-ink);
  }

  .ha-hire-success p {
    margin: 0 0 8px;
    color: var(--ha-muted);
    max-width: 440px;
  }

  /* ========================
     6. MARQUEE BAND
  ======================== */
  .ha-marquee-band {
    position: relative;
    background: var(--ha-bg-alt);
    border-top: 1px solid var(--ha-border);
    border-bottom: 1px solid var(--ha-border);
    padding: 28px 0;
    overflow: hidden;
  }

  .ha-marquee-fade {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 140px;
    z-index: 2;
    pointer-events: none;
  }

  .fade-left {
    left: 0;
    background: linear-gradient(90deg, var(--ha-bg-alt) 0%, transparent 100%);
  }

  .fade-right {
    right: 0;
    background: linear-gradient(270deg, var(--ha-bg-alt) 0%, transparent 100%);
  }

  .ha-marquee-track {
    display: flex;
    width: max-content;
    animation: haMarquee 30s linear infinite;
  }

  .ha-marquee-band:hover .ha-marquee-track {
    animation-play-state: paused;
  }

  .ha-marquee-group {
    display: flex;
    align-items: center;
    gap: 36px;
    padding-right: 36px;
  }

  .ha-marquee-item {
    font-family: var(--font-display);
    font-size: clamp(20px, 2.2vw, 28px);
    font-weight: 500;
    color: var(--ha-muted);
    white-space: nowrap;
  }

  .ha-sparkle {
    color: var(--ha-muted);
    opacity: 0.45;
    flex-shrink: 0;
  }

  @keyframes haMarquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  /* ========================
     7. ROUNDED DARK FOOTER
  ======================== */
  .ha-footer-outer {
    background: var(--ha-bg-alt);
    padding: 56px 0 40px;
  }

  .ha-footer-showcase-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 340px);
    gap: 24px;
    align-items: stretch;
  }

  .ha-footer-card {
    background: linear-gradient(145deg, #0d2552 0%, #09152b 52%, #0c234d 100%);
    color: #ffffff;
    border: 1px solid rgba(147, 197, 253, 0.22);
    border-radius: 40px;
    padding: 72px 36px 44px;
    text-align: center;
    box-shadow: 0 24px 60px rgba(0, 35, 95, 0.28);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ha-footer-video-card {
    position: relative;
    border-radius: 40px;
    overflow: hidden;
    background: #060b16;
    border: 1px solid rgba(147, 197, 253, 0.22);
    box-shadow: 0 24px 60px rgba(0, 35, 95, 0.28);
    min-height: 440px;
  }

  .ha-footer-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .ha-video-mute-btn {
    position: absolute;
    bottom: 18px;
    right: 18px;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 16px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(9, 21, 43, 0.78);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    color: #ffffff;
    font-family: var(--font-body);
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .ha-video-mute-btn:hover {
    background: rgba(0, 113, 227, 0.92);
    transform: translateY(-1px);
  }

  .ha-footer-content {
    max-width: 780px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .ha-footer-eyebrow {
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #93c5fd;
    margin-bottom: 16px;
  }

  .ha-footer-h2 {
    font-family: var(--font-display);
    font-size: clamp(28px, 4vw, 46px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: #ffffff;
    margin: 0 0 16px;
  }

  .ha-footer-sub {
    font-size: 1.02rem;
    color: #d1d5db;
    max-width: 560px;
    margin: 0 0 34px;
    line-height: 1.55;
  }

  .ha-footer-btns {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 34px;
  }

  .ha-btn-white {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 50px;
    padding: 0 28px;
    border-radius: 9999px;
    background: #ffffff;
    color: #0d0f17;
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .ha-btn-white:hover {
    transform: translateY(-2px);
    opacity: 0.92;
  }

  .ha-btn-dark-outline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 50px;
    padding: 0 24px;
    border-radius: 9999px;
    background: transparent;
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.22);
    font-family: var(--font-body);
    font-size: 0.95rem;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .ha-btn-dark-outline:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.45);
  }

  .ha-footer-socials {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-bottom: 34px;
  }

  .ha-social-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }

  .ha-social-circle:hover {
    background: #ffffff;
    color: #0d0f17;
    transform: translateY(-2px);
  }

  .ha-footer-nav {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px 14px;
    margin-bottom: 24px;
    font-size: 0.88rem;
  }

  .ha-footer-nav a {
    color: #d4d4d8;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .ha-footer-nav a:hover { color: #ffffff; }
  .ha-footer-nav .dot { color: #52525b; }

  .ha-footer-bottom {
    width: 100%;
    padding-top: 22px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px 28px;
    font-size: 0.84rem;
    color: #888894;
  }

  /* Floating Action Button */
  .ha-fab {
    position: fixed;
    bottom: 26px;
    right: 26px;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--ha-btn-bg);
    color: var(--ha-btn-ink);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
    z-index: 90;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .ha-fab:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.26);
  }

  /* ========================
     RESPONSIVE BREAKPOINTS
  ======================== */
  @media (max-width: 1080px) {
    .ha-pill-nav {
      display: none;
    }

    .ha-menu-toggle {
      display: inline-flex;
    }

    .ha-proof-bento {
      grid-template-columns: 1fr;
    }

    .ha-case-card {
      grid-template-columns: 1fr;
      gap: 24px;
    }

    .ha-case-body {
      padding: 4px;
    }

    .ha-tools-middle {
      grid-template-columns: 1fr;
      gap: 32px;
    }

    .ha-tools-center {
      order: -1;
    }

    .ha-footer-showcase-grid {
      grid-template-columns: 1fr;
    }

    .ha-footer-video-card {
      max-width: 340px;
      width: 100%;
      margin: 0 auto;
      aspect-ratio: 9 / 16;
      min-height: 0;
      border-radius: 26px;
    }
  }

  @media (max-width: 768px) {
    .ha-header {
      height: 66px;
    }

    .ha-header-inner,
    .ha-container {
      padding: 0 18px;
    }

    .ha-brand-name {
      font-size: 1.15rem;
    }

    .ha-icon-circle,
    .ha-menu-toggle {
      width: 38px;
      height: 38px;
    }

    .ha-hero {
      padding: 96px 18px 0;
      min-height: auto;
    }

    .ha-hero-content {
      padding-bottom: 28px;
    }

    .ha-greeting {
      font-size: 0.74rem;
      margin-bottom: 12px;
    }

    .ha-hero-title {
      font-size: clamp(27px, 7.6vw, 40px);
      line-height: 1.12;
      letter-spacing: -0.03em;
      margin-bottom: 18px;
      gap: 2px;
    }

    .ha-role-tabs {
      gap: 7px;
      margin-bottom: 16px;
    }

    .ha-role-tab {
      height: 40px;
      min-width: 40px;
      padding: 0 11px;
      font-size: 0.82rem;
    }

    .ha-role-tab.expanded {
      padding: 0 15px;
    }

    .ha-hero-tagline {
      font-size: 0.9rem;
      line-height: 1.55;
      margin-bottom: 22px;
      padding: 0 4px;
    }

    .ha-btn-primary,
    .ha-btn-outline {
      min-height: 45px;
      padding: 11px 20px;
      font-size: 0.88rem;
    }

    .ha-hero-cta-row {
      width: 100%;
      flex-direction: column;
      gap: 10px;
    }

    .ha-hero-cta-row .ha-btn-primary,
    .ha-hero-cta-row .ha-btn-outline {
      width: 100%;
    }

    .ha-hero-banner-stage {
      padding: 0 0 28px;
      margin-top: 6px;
    }

    .ha-hero-banner-frame {
      border-radius: 18px;
    }

    /* Clean, balanced section rhythm on mobile */
    .ha-band {
      padding: 48px 0;
    }

    .ha-section-head {
      margin-bottom: 28px;
    }

    .ha-eyebrow-label {
      font-size: 0.68rem;
      letter-spacing: 0.08em;
      margin-bottom: 8px;
    }

    .ha-h2 {
      font-size: clamp(22px, 6.2vw, 30px);
      line-height: 1.15;
      letter-spacing: -0.025em;
      margin-bottom: 10px;
    }

    .ha-subtitle {
      font-size: 0.88rem;
      line-height: 1.55;
    }

    /* Compact Horizontal Stats inside Proof Cards */
    .ha-proof-bento {
      gap: 12px;
    }

    .ha-proof-card {
      padding: 18px 16px;
      border-radius: 22px;
    }

    .ha-stat-trio {
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 4px;
    }

    .ha-stat-col {
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 3px;
      padding-bottom: 0;
      border-bottom: none;
    }

    .ha-stat-big {
      font-size: 1.3rem;
    }

    .ha-stat-cap {
      font-size: 0.7rem;
      line-height: 1.28;
      text-align: center;
    }

    .ha-proof-note {
      font-size: 0.84rem;
    }

    .ha-industry-pills {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      gap: 6px;
      margin: 4px 0 10px;
    }

    .ha-industry-pills::-webkit-scrollbar {
      display: none;
    }

    .ha-industry-pills .ha-cat-pill {
      padding: 5px 11px;
      font-size: 0.74rem;
      flex-shrink: 0;
    }

    /* Featured Case Study */
    .ha-case-card {
      padding: 12px;
      border-radius: 22px;
      gap: 16px;
    }

    .ha-case-media {
      border-radius: 16px;
    }

    .ha-case-body {
      padding: 2px 6px 8px;
      gap: 10px;
    }

    .ha-case-title {
      font-size: 1.32rem;
      line-height: 1.2;
    }

    .ha-case-desc {
      font-size: 0.88rem;
      line-height: 1.55;
    }

    .ha-case-links {
      flex-direction: column;
      width: 100%;
      gap: 9px;
      margin-top: 4px;
    }

    .ha-case-links .ha-btn-primary,
    .ha-case-links .ha-btn-outline {
      width: 100%;
    }

    /* Editing Skills Hub — compact 2x2 grid */
    .ha-tools-hub {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      align-items: stretch;
    }

    .ha-tools-middle {
      display: contents;
    }

    .ha-tools-center {
      grid-column: 1 / -1;
      order: -1;
      margin-bottom: 8px;
    }

    .ha-tool-cluster {
      background: var(--ha-surface);
      border-radius: 18px;
      padding: 12px 10px;
      gap: 8px;
      justify-content: flex-start;
    }

    .ha-cluster-pill {
      order: -1;
      padding: 5px 10px;
      font-size: 0.72rem;
      gap: 4px;
    }

    .ha-skill-chips {
      gap: 5px;
    }

    .ha-skill-chip {
      padding: 5px 10px;
      font-size: 0.74rem;
      box-shadow: none;
    }

    /* Horizontal scrollable filter strip */
    .ha-filter-bar {
      flex-wrap: nowrap;
      justify-content: flex-start;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      gap: 8px;
      margin: 20px -18px 0;
      padding: 4px 18px;
    }

    .ha-filter-bar::-webkit-scrollbar {
      display: none;
    }

    .ha-filter-pill {
      flex-shrink: 0;
      padding: 8px 15px;
      font-size: 0.82rem;
    }

    /* Video Cards */
    .ha-work-group-spaced {
      margin-top: 34px;
    }

    .ha-work-grid {
      grid-template-columns: 1fr;
      gap: 18px;
    }

    .ha-vertical-grid {
      gap: 18px;
    }

    .ha-work-card {
      padding: 13px;
      border-radius: 22px;
      gap: 12px;
    }

    .ha-work-body {
      padding: 2px 4px 6px;
      gap: 8px;
    }

    .ha-card-h3 {
      font-size: 1.05rem;
    }

    .ha-card-desc {
      font-size: 0.86rem;
      line-height: 1.55;
    }

    .ha-expand-btn {
      font-size: 0.82rem;
    }

    /* Extras Callout — sleek, editorial, compact */
    .ha-extras-card {
      margin-top: 28px;
      padding: 20px 18px;
      border-radius: 22px;
      gap: 16px;
    }

    .ha-extras-list {
      font-family: var(--font-body);
      font-size: 0.92rem;
      font-weight: 500;
      line-height: 1.55;
    }

    .ha-extras-card .ha-btn-primary {
      width: 100%;
      min-height: 44px;
      padding: 11px 16px;
      font-size: 0.84rem;
      border-radius: 16px;
    }

    /* Hire Form on mobile */
    .ha-hire-card {
      padding: 24px 18px;
      border-radius: 22px;
    }

    .ha-hire-header {
      margin-bottom: 22px;
    }

    .ha-form-row {
      grid-template-columns: 1fr;
      gap: 14px;
    }

    .ha-hire-form {
      gap: 16px;
    }

    .ha-type-pill {
      padding: 8px 14px;
      font-size: 0.82rem;
    }

    .ha-hire-submit-row {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
      gap: 12px;
    }

    .ha-hire-submit-row .ha-btn-primary {
      width: 100%;
    }

    .ha-direct-mail-link {
      font-size: 0.82rem;
    }

    /* Marquee */
    .ha-marquee-band {
      padding: 18px 0;
    }

    .ha-marquee-item {
      font-size: 1.1rem;
    }

    .ha-marquee-fade {
      width: 52px;
    }

    /* Footer Card — refined typography & spacing */
    .ha-footer-outer {
      padding: 36px 0 84px;
    }

    .ha-footer-card {
      border-radius: 24px;
      padding: 36px 18px 28px;
    }

    .ha-footer-eyebrow {
      font-size: 0.66rem;
      letter-spacing: 0.08em;
      margin-bottom: 10px;
    }

    .ha-footer-h2 {
      font-size: 1.32rem;
      line-height: 1.24;
      letter-spacing: -0.02em;
      margin-bottom: 10px;
    }

    .ha-footer-sub {
      font-size: 0.86rem;
      line-height: 1.55;
      margin-bottom: 22px;
    }

    .ha-footer-btns {
      width: 100%;
      flex-direction: column;
      gap: 9px;
      margin-bottom: 24px;
    }

    .ha-btn-white,
    .ha-btn-dark-outline {
      width: 100%;
      min-height: 44px;
      height: auto;
      padding: 10px 18px;
      font-size: 0.86rem;
    }

    .ha-footer-socials {
      gap: 10px;
      margin-bottom: 22px;
    }

    .ha-social-circle {
      width: 38px;
      height: 38px;
    }

    .ha-footer-nav {
      gap: 8px 10px;
      font-size: 0.8rem;
      margin-bottom: 18px;
    }

    .ha-footer-bottom {
      padding-top: 16px;
      font-size: 0.76rem;
      gap: 4px 16px;
    }

    .ha-fab {
      bottom: 18px;
      right: 18px;
      width: 44px;
      height: 44px;
    }
  }
</style>
