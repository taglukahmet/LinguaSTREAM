import { NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // Utility for conditional classes
//import { useEffect, useState } from 'react'; //legacy import

export default function Navbar() {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    
    const handleLogout = () => {
        logout();
        // You might want to navigate to home here
        navigate('/');
    };
    /* LEGACY CODE
    const [currentText, setCurrentText] = useState<string>("LinguaSTREAM");
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [textIndex, setTextIndex] = useState<number>(0);
    const [charIndex, setCharIndex] = useState<number>(0);

    const textOptions: string[] = [
        "LinguaSTREAM",
        "LanguageSTREAM",
        "DilSTREAM",
        "IdiomaSTREAM",
        "SpracheSTREAM",
        "LangueSTREAM",
        "JęzykSTREAM",
        "ЯзыкSTREAM",
        "لغةSTREAM",
        "语言STREAM",
        "言語STREAM",
        "BahasaSTREAM"
    ]

    const typingSpeed = 100; // Speed of typing effect (ms)
    const deletingSpeed = 50; // Speed of deleting effect (ms)
    const delayBetweenTexts = 2000; // Delay before switching text (ms)

    // In your VisitorNavbar component

  useEffect(() => {
    let timeoutId: number;

    const handleTyping = () => {
      const currentWord = textOptions[textIndex];
      
      // Typing logic
      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          setCurrentText(currentWord.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          // Wait before deleting
          timeoutId = window.setTimeout(() => setIsDeleting(true), delayBetweenTexts);
        }
      } 
      // Deleting logic
      else {
        if (charIndex > 0) {
            setCurrentText(currentWord.slice(0, charIndex - 1));
            setCharIndex(charIndex - 1);
        } else {
          // Finished deleting, move to the next word
          setIsDeleting(false);
          setTextIndex((prevIndex) => (prevIndex + 1) % textOptions.length);
        }
      }
    };

    // Set the timeout for the next character
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    timeoutId = window.setTimeout(handleTyping, speed);

    // Cleanup function to clear the timeout
    return () => clearTimeout(timeoutId);



  }, [charIndex, isDeleting, textIndex]); // Dependencies are still correct*/

    return (
        <>
            <div className="relative flex min-h-screen flex-col bg-background">
                <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className=" flex h-20 w-full items-center justify-between px-4 sm:px-8 lg:px-12">
                        <div className="mr-4 hidden md:flex flex-1"> 
                            <NavLink to="/" className="mr-6 flex items-center space-x-2">
                                <span className="font-bold text-2xl tracking-tight">
                                    <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                                        LiveLang
                                    </span>
                                </span>
                            </NavLink>
                        </div>

                        <nav className="hidden md:flex flex-1 items-center justify-center space-x-8 text-base font-medium">
                            {["Explore", "Features", "STREAM", "Why LinguaSTREAM?", "FAQ"].map((item) => (
                                <NavLink
                                    key={item}
                                    to="" 
                                    className={({ isActive }) =>
                                        cn(
                                            "transition-colors hover:text-primary",
                                            isActive ? "text-foreground" : "text-muted-foreground"
                                        )
                                    }
                                >
                                    {item}
                                </NavLink>
                            ))}
                        </nav>

                        <div className="flex flex-1 items-center justify-end space-x-4">
                            {user ? (
                                <>
                                    <div className="hidden md:flex items-center text-base font-medium text-muted-foreground">
                                        <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                        {user?.first_name} {user?.last_name}
                                    </div>
                                    <Button 
                                        variant="secondary" 
                                        size="default" 
                                        onClick={handleLogout}
                                        className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                                    >
                                        Log Out
                                    </Button>
                                </>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <NavLink to="/login">
                                        <Button variant="ghost" size="default">Log In</Button>
                                    </NavLink>
                                    <NavLink to="/signup">
                                        <Button size="default" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                                            Sign Up
                                        </Button>
                                    </NavLink>
                                </div>
                            )}
          
                            <div className="md:hidden">
                                <Button variant="ghost" size="icon">
                                    {/* Replace with an SVG icon if you don't have FontAwesome loaded, or keep <i> */}
                                    <i className="fas fa-bars"></i>
                                </Button>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1">
                    <Outlet />
                </main>
    
            </div>
        </>
    );
}
