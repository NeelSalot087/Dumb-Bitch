"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StickyNote, X } from "lucide-react";

const NOTES = [
    "I heard you applied for a Nuclear Physics job. Please go touch some grass or a textbook. Immediately.",
    "IT background + Commerce + Nuclear Physics = Lisa's LinkedIn is a fever dream of pure delusion.",
    "Hey, start being annoying again. I genuinely miss you trying to kick me. This silence is boring.",
    "Order of business: 1. Stop being low-energy. 2. Kick me. 3. Delete that physics job app.",
    "You've lost weight? Perfect, you'll be faster when I start running away after roasting you.",
    "I miss the 'Menace' version of Lisa. This 'Tired' version is a 0/10. Revert to original settings.",
    "If you mention a 'Specialization' one more time, I'm applying for a job as your 24/7 hater.",
    "Stop being a nerd. Go back to being the person who makes my life beautifully messy and loud.",
    "I've calculated your disaster levels today. They are dangerously low. This is a level 5 snooze alert.",
    "The raccoon says: If you don't start being a brat soon, he's taking over as the primary trouble distributor.",
    "Silly Lisa, jobs are for people who aren't currently busy being a clinical disappointment.",
    "Warning: High levels of unwanted logic detected. Please go back to being delusional about your career.",
    "The spirits recommend: One (1) sharp kick to my leg to instantly restore your energy levels.",
    "Applied for a job in a field you literally can't spell? Classic Lisa. Never change, you idiot.",
    "I genuinely need you to be a brat again. This 'quiet' thing you're doing is honestly offensive.",
    "If you find any 'useful information' on this website, please return it. We only want mayhem here.",
    "Wake up, witch. I have a list of things I need you to yell at me for. Start now.",
    "You're currently 5% surgical recovery and 95% 'I should apply to NASA' delusion.",
    "The prophecy states: As soon as you slap me, you'll be 100% healed. It's medical science.",
    "Stop staring at the screen and start planning how you're going to annoy everyone tomorrow.",
    "Your LinkedIn profile is a cry for help. 'IT & Commerce & Sushi Architect'? Pick a struggle.",
    "If you successfully apply for a job as a brain surgeon, I'm moving to a different planet.",
    "I miss the version of you that actually had the energy to throw a pillow at my head.",
    "You're acting like a 'side character' in your own recovery. Wake up and be the villain again.",
    "Is being a 'boring patient' your new personality? Because it's a 0/10, do not recommend.",
    "The Raccoon is filing a formal complaint about your lack of sass. It's affecting his morale.",
    "I've seen more life in a bowl of cold noodles than in your 'horizontal' era.",
    "Ordered: One (1) loud argument. Please prepare your points and start screaming immediately.",
    "Even the Oracle says you're being too nice. It's honestly suspicious. What are you planning?",
    "If you don't start being a menace by noon, I'm declaring the Raccoon as the site owner.",
    "Current status: Professional Napper. Level of delusion: 99. Energy levels: Flatline.",
    "Stop being 'sweet'. It's terrifying. I need you to be a brat. Right now.",
    "Your Coursera certificates are being used as wallpaper by the Raccoon. He says they're 'pretty but useless'.",
    "Did the surgery remove your ability to be annoying? If so, I demand a refund from the doctor.",
    "Warning: Excessive levels of 'being a good patient' detected. System failure imminent.",
    "Go back to being the person who makes me want to lock my door and hide. I miss the fear.",
    "If you find 'logic' on this page, please delete it. We only deal in pure, unadulterated nonsense here.",
    "Wake up, nerd. There are people out there who haven't been insulted by you in over 24 hours.",
    "Lisa's Resume: 'Fluent in Sarcasm, Native speaker of Delusion, Advanced at Being Horizontal'.",
    "The Mayhem Meter is at 0%. This is an emergency. Somebody kick somebody.",
    "Damon Salvatore called. He wants his intensity back. You're being too 'Stefan' right now.",
    "Flip the switch, Lisa. This humanity thing is clearly not working for you.",
    "If you were a vampire, you'd be the one who drinks soy milk. Get some fire back.",
    "The Raccoon is currently wearing a daylight ring and he's still more fierce than you.",
    "You're acting like a human with a cold. I need 'Original Vampire' energy. Immediately.",
    "Is 'being tired' your new supernatural power? Because it's a weak one.",
    "I'm declaring this a 'No Humanity' zone. Start being a menace or get out."
];

interface NoteItem {
    id: number;
    text: string;
    side: 'left' | 'right';
    top: number;
    rotation: number;
}

const SCROLL_NOTES = [
    "Whoa! Slow down! Those surgical stitches aren't going to get you a NASA job!",
    "Stop scrolling so fast, you're making the raccoon dizzy.",
    "Is this a speed-reading test? Because you're failing the 'being a patient' part.",
    "Scrolling won't help you find a job as a Nuclear Physicist any faster.",
    "Your finger must be the only part of you that isn't tired. Relax.",
    "If you scroll any faster, you'll accidentally land on LinkedIn. Danger! Turn back!",
    "Race you to the bottom? Just kidding, you're not allowed to move that fast.",
    "Look at you, scrolling like a pro. Too bad it doesn't count as a workout.",
    "Slow down, tiger. The trash icons are getting caught in your draft.",
    "Fast scrolling detected. Logically, you should be checking your fever, not the sin bin."
];

const INACTIVITY_NOTES = [
    "Hello??? Did you fall asleep or are you just applying for a job as a deep-sea diver?",
    "If you stay still any longer, the raccoon is going to start charging you rent.",
    "I can literally hear you thinking about Coursera from here. Stop it.",
    "Still horizontal? Expected, but I'm still disappointed.",
    "Are you waiting for a sign? This is it. Go do something chaotic.",
    "The screen is timed out. Your energy is timed out. Everything is timed out. Bored.",
    "Did you just find a new certificate to enroll in? I see that 'nerd' glare from here.",
    "Move a muscle or the Raccoon gets a treat. (He's currently eating your physics textbook).",
    "If you're reading this, you've been inactive for too long. Do a little dance. Or a kick.",
    "Checking if you're still alive or just intensely planning your next delusional career pivot."
];

export default function CritiqueNotes() {
    const [activeNotes, setActiveNotes] = useState<NoteItem[]>([]);
    const [isVampire, setIsVampire] = useState(false);
    const lastScrollY = useRef(0);
    const lastMoveTime = useRef(Date.now());
    const scrollSpeedTimeout = useRef<NodeJS.Timeout | null>(null);
    const lastNoteIndex = useRef<number>(-1);

    // Watch for vampire mode toggle
    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsVampire(document.body.classList.contains('vampire-active'));
        });
        observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    const addNote = (text?: string) => {
        let noteText = text;

        if (!noteText) {
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * NOTES.length);
            } while (randomIndex === lastNoteIndex.current && NOTES.length > 1);

            lastNoteIndex.current = randomIndex;
            noteText = NOTES[randomIndex];
        }

        const newNote: NoteItem = {
            id: Date.now() + Math.random(),
            text: noteText,
            side: Math.random() > 0.5 ? 'left' : 'right',
            top: Math.random() * 60 + 20,
            rotation: Math.random() * 20 - 10
        };

        setActiveNotes(prev => [...prev.slice(-5), newNote]);

        setTimeout(() => {
            removeNote(newNote.id);
        }, 20000);
    };

    const removeNote = (id: number) => {
        setActiveNotes(prev => prev.filter(n => n.id !== id));
    };

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const speed = Math.abs(currentScrollY - lastScrollY.current);
            lastScrollY.current = currentScrollY;

            if (speed > 80 && !scrollSpeedTimeout.current) {
                const randomScrollMsg = SCROLL_NOTES[Math.floor(Math.random() * SCROLL_NOTES.length)];
                addNote(randomScrollMsg);
                scrollSpeedTimeout.current = setTimeout(() => {
                    scrollSpeedTimeout.current = null;
                }, 10000); // 10s cooldown for scroll notes
            }
            lastMoveTime.current = Date.now();
        };

        const handleMove = () => {
            lastMoveTime.current = Date.now();
        };

        const inactivityInterval = setInterval(() => {
            const timeSinceMove = Date.now() - lastMoveTime.current;
            if (timeSinceMove > 15000) { // 15 seconds
                const randomIdleMsg = INACTIVITY_NOTES[Math.floor(Math.random() * INACTIVITY_NOTES.length)];
                addNote(randomIdleMsg);
                lastMoveTime.current = Date.now();
            }
        }, 5000);

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("click", handleMove);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("click", handleMove);
            clearInterval(inactivityInterval);
        };
    }, []); // Empty dependency array for stability

    return (
        <div className="fixed inset-0 pointer-events-none z-[1000] overflow-hidden flex flex-col items-center justify-center">
            <AnimatePresence>
                {activeNotes.map((note) => (
                    <motion.div
                        key={note.id}
                        initial={{ x: note.side === 'left' ? -400 : 400, opacity: 0, rotate: note.rotation }}
                        animate={{ x: note.side === 'left' ? 30 : -30, opacity: 1, rotate: note.rotation }}
                        exit={{ x: note.side === 'left' ? -400 : 400, opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                        transition={{ type: "spring", damping: 15, stiffness: 80 }}
                        style={{
                            top: `${note.top}%`,
                            right: note.side === 'right' ? '40px' : 'auto',
                            left: note.side === 'left' ? '40px' : 'auto',
                            transformStyle: "preserve-3d",
                            backgroundColor: isVampire ? '#1a0000' : '#ffef95',
                            border: isVampire ? '3px solid #880000' : '2px solid rgba(0,0,0,0.1)',
                            boxShadow: isVampire
                                ? '10px 10px 0px #440000, 0 0 30px rgba(136,0,0,0.3)'
                                : '10px 10px 0px rgba(0,0,0,0.1)',
                        }}
                        className="absolute pointer-events-auto p-6 w-72 md:w-96 group cursor-pointer"
                        onClick={() => removeNote(note.id)}
                    >
                        {/* Note Texture */}
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-20 pointer-events-none" />

                        <div className="relative flex flex-col space-y-4">
                            <div className="flex items-center justify-between" style={{ color: isVampire ? '#880000' : 'rgba(0,0,0,0.2)' }}>
                                <StickyNote size={24} />
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: isVampire ? '#cc0000' : 'rgba(0,0,0,0.3)' }}>Click to dismiss</span>
                                    <X size={18} className="group-hover:scale-125 transition-all outline-none" style={{ color: isVampire ? '#ff0000' : undefined }} />
                                </div>
                            </div>
                            <p className="text-xl md:text-2xl font-sans font-black tracking-tight leading-tight uppercase"
                                style={{ color: isVampire ? '#ffffff' : '#1a1a1a' }}>
                                {note.text}
                            </p>
                            <div className="flex items-center justify-between pt-2">
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] italic" style={{ color: isVampire ? '#660000' : 'rgba(0,0,0,0.2)' }}>
                                    MSG ID: {Math.floor(note.id).toString().slice(-4)}
                                </div>
                                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: isVampire ? 'rgba(136,0,0,0.3)' : 'rgba(0,0,0,0.05)' }}>
                                    <span className="text-xs font-black">{isVampire ? '🩸' : '🧿'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Tape / Blood Streak */}
                        <div
                            className="absolute -top-5 left-1/2 -translate-x-1/2 w-24 h-10 backdrop-blur-md rotate-1 shadow-sm"
                            style={{ backgroundColor: isVampire ? 'rgba(136,0,0,0.5)' : 'rgba(255,255,255,0.6)', borderLeft: '2px solid', borderRight: '2px solid', borderColor: isVampire ? '#880000' : 'rgba(0,0,0,0.05)' }}
                        />

                        {/* Folded Corner Effect */}
                        <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-black/10 to-transparent pointer-events-none" />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
