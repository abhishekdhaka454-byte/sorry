const state = {
    currentStep: 0,
};

const dom = {
    gif: document.querySelector('.gif-image'),
    title: document.querySelector('.title'),
    description: document.querySelector('.description'),
    btnGroup: document.querySelector('.btn-group'),
};

const pages = [
    {
        // Page 1 (Step 0)
        gif: "https://media.tenor.com/8kIKTOjeiAwAAAAm/bubududu-panda.webp", // Placeholder
        title: "Can I talk to you for a moment?",
        description: "I really need to say something important.",
        buttons: [
            { text: "Yes, I’ll listen", action: 4 }, // Go to Page 5 (Step 4) - Using index 4
            { text: "No", action: 1 } // Go to Page 2 (Step 1)
        ]
    },
    {
        // Page 2 (Step 1)
        gif: "https://media.tenor.com/qqRoBpnjOrIAAAAm/tkthao219-bubududu.webp",
        title: "Please hear me once…",
        description: "I understand you might be upset.",
        buttons: [
            { text: "Okay", action: 4 }, // Go to Page 5 (Step 4)
            { text: "No", action: 2 } // Go to Page 3 (Step 2)
        ]
    },
    {
        // Page 3 (Step 2)
        gif: "https://media.tenor.com/iHMoQLEr4p8AAAAm/love-bear.webp",
        title: "I respect how you feel.",
        description: "Your feelings matter to me.",
        buttons: [
            { text: "I’ll listen", action: 4 }, // Go to Page 5 (Step 4)
            { text: "No", action: 3 } // Go to Page 4 (Step 3)
        ]
    },
    {
        // Page 4 (Step 3)
        gif: "https://media.tenor.com/npdAdDGrVo8AAAAm/bubududu-panda.webp",
        title: "Please don’t ignore this.",
        description: "I’m asking honestly and respectfully.",
        buttons: [
            { text: "Yes, I’ll listen", action: 4 } // Go to Page 5 (Step 4)
        ]
    },
    {
        // Page 5 (Step 4)
        gif: "https://media.tenor.com/ME3ZVwVEJI8AAAAm/tkthao219-bear.webp",
        title: "Thank you for listening.",
        description: "You know I’m not always good with words… but I’ve tried my best. So please, read this with patience.",
        buttons: [
            { text: "Continue", action: 5 } // Go to Page 6 (Step 5)
        ]
    },
    // Apology Pages (Starting Step 5 / Page 6)
    {
        // Page 6 (Step 5)
        gif: "",
        title: "EK MAUKA AUR JIYA... ONE LAST CHANCE.",
        description: `
**I know I hurted you, and I'm truly sorry.**
I made mistakes. I said things I should never have said, and I made decisions that caused you pain. I can't change what happened, but I can take responsibility for it.

I'm not asking you to forget everything overnight. All I'm asking for is one last chance to show you through my actions—not just my words—that I've learned from my mistakes and that I genuinely want to become a better person.

Whatever you decide, I will respect your decision. Thank you for taking the time to read this. It means more to me than you know.

`


        ,
        buttons: [{ text: "Continue", action: 6 }]
    },
    {
        // Page 7 (Step 6)
        gif: "",
        title: "No excuse can change what I did.",
        description: `
I'm sorry I hurt you.. it hurts me too.

I can't undo what happened, and I'm not here to pretend one mistake broke everything. 
I'm not asking you to forget it... I'm just asking you to see that I'm genuinely trying to be better.

Losing your trust feels like carrying a weight I cannot put down... Every moment we shared still lives in me.

I don't want to lose you ever.

If your heart has even a little space left for me...
give me one last chance to care for you the way you always deserved.
`,
        buttons: [{ text: "Continue", action: 7 }]
    },
    {
        // Page 8 (Step 7)
        gif: "",
        title: "teri sath kuch achi yaade",
        description: `
        kab first time me tere se mila tha ,us time tera mere ko aap bolna mtlb alag he feel hua tha ,aur phir pata nhi mere komkya hua tha me tere ko dhund ne laga achanak se 
        ke jiya kidhar gyi aur mere ko tere se milke ek apnapan feel hua tha aur pta nhi me icecream khate khate aaya tere pass aur mere ko kya hua mere ek dm sweet se awaj mei 
         bola jiya le  tu icecream kha ,aur phir apn puri raat dono ne ek best movemet/time spend kara ek sath tere ko to sarting me mere se 38% pyar tha but mere ko to 100% tha ,aur hn 
         tere contact no. exchange karna mere sath aur madhusadan ke piche se jaab aarhe the tab tu aur me girr gye the aur mere perr pe bhi lag gyi thik ,tere ko to bilkul bhi mtlb hoss nhi 
         tha but ye sab meri life ka sab se best movemet tha tere sath aur me yhi cahta hu aage bhi  ese he movements aaye  aur ese he enjoy kare ,tera etna dhyan rakhna mera ,aur 
         meri  tabiyat kharab hone par tune etna kuch kara ,aur bike pe bhi tune mera pura dhyan rakha etna koi nhi kar skta kisi ke liye bas tune kara mere liye aur me tere liye kuch nhi kar paya mere ko uska dukh hai 
         ,bas aane ke baad mere sath ek date pe chal ke lena,aur tere sath guru dware jana mene usdin tere ko jiya nhi bas ek alag  ladki dekha jo ke bas meri hai sirf bas meri
         
         TERA USELESS... FOREVER 

`,
        buttons: [{ text: "Continue", action: 8 }]
    },
    {
        // Page 9 (Step 8)
        gif: "",
        title: "I never meant to become your pain.",
        description: `
Believe me,

I never meant to make you feel that pain.

Without you,

everything feels incomplete.

Every joy,

every small moment,

loses its meaning.

All I wish for is to rebuild what I carelessly damaged.

I promise,

I will never again take your emotions lightly.

Because honestly,

nothing in this world feels heavier

than knowing I became the reason for your pain.
`,
        buttons: [{ text: "Continue", action: 9 }]
    },
    {
        // Page 10 (Step 9)
        gif: "",
        title: "You deserve better.",
        description: `
You deserve to be treated with nothing but care and respect.

And it truly hurts me knowing that I failed to give you that.

You gave me your trust,

your time,

your presence,

as a friend who stood by me without hesitation.

And I did not always value that the way I should have.

That realisation carries a weight I cannot ignore.

Because a partnership like yours deserved patience,

understanding,

and kindness.

I deeply regret the moments where I became less than the man you deserved.
`
        ,
        buttons: [{ text: "Continue", action: 10 }]
    },
    {
        // Page 11 (Step 10)
        gif: "",
        title: "I'm not giving up.",
        description: `
I know forgiveness takes time,

and I’m willing to wait.

I’m not giving up on us.

You are truly worth every bit of effort.

But I also want to be honest about something.

When I message you every day,

I sometimes worry that my presence might feel like a disturbance.

That seeing my messages again and again

might not always bring comfort.

I want to talk to you,

I miss our conversations,

but I never want to become a source of pressure or irritation.

Just remember one thing.

With or without conversation,

you are still important to me.
`
        ,
        buttons: [{ text: "Continue", action: 11 }]
    },
    {
        // Page 12 (Step 11)
        gif: "",
        title: "One last thing...",
        description: `
Thank you for reading this far.

It truly means the world to me that you even took the time to listen.

You will always be my favourite person.

I have just one last question to ask
WILL U BE MY PYARI SE GRLFRIEND?.
`
        ,
        buttons: [{ text: "Continue", action: 12 }]
    },
    {
        // Page 13 (Step 12 - Final)
        gif: "",
        title: "Please forgive me.",
        description: `
I value you more than I can ever put into words.

I truly hope you can find it in your heart to forgive me.

Jyada sochogi to umar nikal jayegi…

I’m here whenever you feel ready to talk.
AUR pagli gyada na soch tu ek best ladki hai mene tere mei ek potential dekha ahi kuch karne ka ,jese tera gym jaane ka aur tere designs ko leke jitni
tu dedicated thi ik tu kuch bhi kar skti hai mere ko mere se jyada tere pe yakin hai.
`
        ,
        buttons: [] // NO buttons for final page
    }
];

function resetScroll() {
    if (dom.description) {
        dom.description.scrollTop = 0;
    }
}


function renderStep(stepIndex) {
    const container = document.querySelector('.container');

    // 1. Fade Out
    container.classList.add('fade-out');

    // 2. Wait for fade out, then update content and fade in
    setTimeout(() => {
        // Update Content
        const currentPage = pages[stepIndex] || pages[0];

        // LOGIC: Step 0-4 (Pages 1-5) = Asking Mode (GIFs)
        // LOGIC: Step 5+ (Page 6+) = Apology Mode (No GIFs, Text Only)

        if (stepIndex >= 5) {
            // Apology Mode
            dom.gif.parentElement.style.display = 'none';
            document.body.className = 'apology-mode';
            // Ensure any stale specific step classes are gone
        } else {
            // Asking Mode (Steps 0-4)
            dom.gif.parentElement.style.display = 'flex';
            dom.gif.src = currentPage.gif;

            // Base asking mode
            let bodyClass = 'asking-mode';
            if (stepIndex === 4) {
                bodyClass += ' step-4'; // Keep special lightness for "Thank you" page
            }
            document.body.className = bodyClass;
        }

        dom.title.textContent = currentPage.title;
        dom.description.textContent = currentPage.description;
        resetScroll();

        dom.btnGroup.innerHTML = '';
        currentPage.buttons.forEach(btn => {
            const button = document.createElement('button');
            button.textContent = btn.text;
            button.className = 'btn';
            button.onclick = () => {
                state.currentStep = btn.action;
                renderStep(state.currentStep);
            };
            dom.btnGroup.appendChild(button);
        });

        // 3. Fade In
        container.classList.remove('fade-out');

    }, 500); // Match CSS transition duration (0.5s)
}

function init() {
    // Initial render without delay/fade-out for the very first view
    const container = document.querySelector('.container');
    container.classList.add('initial-load');

    // Check if we need to set initial content manually to avoid fade-out on load
    // Actually, let's just create a separate render function for init or a flag
    // For simplicity, let's just inline the initial render logic or call renderStep with a flag.
    // Let's modify renderStep to accept a 'fast' flag? 
    // Or just manually populate for init.

    // Initial population (duplicate logic for simplicity in this constraint)
    const stepIndex = state.currentStep;
    const currentPage = pages[stepIndex] || pages[0]; // Ensure currentPage is defined for init
    if (stepIndex >= 5) {
        dom.gif.parentElement.style.display = 'none';
        document.body.className = 'apology-mode';
    } else if (stepIndex <= 3) {
        dom.gif.parentElement.style.display = 'flex';
        dom.gif.src = currentPage.gif;
        document.body.className = `asking-mode step-${stepIndex}`;
    } else { // Handle Page 5 (Index 4) for initial load
        dom.gif.parentElement.style.display = 'flex';
        dom.gif.src = currentPage.gif;
        document.body.className = 'asking-mode step-4';
    }
    dom.title.textContent = currentPage.title;
    dom.description.textContent = currentPage.description;
    dom.btnGroup.innerHTML = '';
    currentPage.buttons.forEach(btn => {
        const button = document.createElement('button');
        button.textContent = btn.text;
        button.className = 'btn';
        button.onclick = () => {
            state.currentStep = btn.action;
            renderStep(state.currentStep);
        };
        dom.btnGroup.appendChild(button);
    });
}

function createFloatingEmojis() {
    const layer = document.createElement('div');
    layer.className = 'emoji-layer';
    document.body.appendChild(layer);

    const emojis = ['😢', '😞', '💔', '🥺'];
    const emojiCount = 15; // Small to medium number

    for (let i = 0; i < emojiCount; i++) {
        const span = document.createElement('span');
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.className = 'emoji';

        // Randomize properties using CSS variables
        const left = Math.random() * 100; // 0-100%
        const duration = 15 + Math.random() * 15; // 15-30s base
        const delay = Math.random() * 20; // 0-20s delay
        const size = 1.2 + Math.random() * 1; // 1.2rem - 2.2rem

        span.style.setProperty('--left', `${left}%`);
        span.style.setProperty('--duration', `${duration}s`);
        span.style.setProperty('--delay', `-${delay}s`);
        span.style.setProperty('--size', `${size}rem`);

        layer.appendChild(span);
    }
}

function init() {
    renderStep(state.currentStep);
    createFloatingEmojis();
}

document.addEventListener('DOMContentLoaded', init);
