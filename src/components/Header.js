import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'


export default function Header() {

    const [ToggleMenu, setToggleMenu] = useState(false);
    return (
        <>
            <div className="flex justify-between px-5 py-2 bg-primary">

                <a className="font-bold text-white" href="#">Sabreen</a>
                <nav className="hidden md:block">
                    <ul className="flex text-white space-x-2">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Projects</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </nav>

                <button onClick={() => setToggleMenu(!ToggleMenu)} className='block md:hidden'><Bars3Icon className='text-white h-5' /> </button>


            </div>
            {ToggleMenu && <nav className="block md:hidden mobile-nav h-screen w-full bg-gray-500 text-center">
                <ul classnnname="flex flex-col text-white">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#">contact</a></li>
                </ul>
            </nav>}

        </>)
}
