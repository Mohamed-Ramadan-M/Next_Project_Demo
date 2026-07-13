import { Button } from "@/components/ui/button"
import Link from "next/link"

const Header = () => {
    return (
        <>
            <nav className="w-full py-3 px-10 bg-red-100" > 
                <div>
                <section className="flex justify-end items-center gap-10">
                    <Button variant="default" size="lg">
                        <Link href="/login">SIGN IN</Link>
                    </Button>
                    <Button variant="default" size="lg">
                        <Link href="/register">SIGN UP</Link>
                    </Button>
                </section>
                </div>
            </nav>
        </>
    );
}

export default Header;