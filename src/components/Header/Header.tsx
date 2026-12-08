import { Link } from "react-router-dom";
import { AnimatedTabs } from "../AnimatedTabs/AnimatedTabs";

export const Header = () => {
    return (
        <header>
            <div className="max-w-5xl mx-auto px-10 md:px-0">
                <div className="flex text-neutral-100">
                    <Link to={"/"}>
                        <h1 className="text-[50px] font-light whitespace-nowrap select-none">LS</h1>
                    </Link>
                    <AnimatedTabs />
                </div>
            </div>
            <div className="h-[1px] bg-neutral-800"></div>
        </header>
    )
}