import React from 'react';
import logo from '../assets/logo.svg';
import home from '../assets/home.svg';
import media from '../assets/media.svg';
import message from '../assets/message.svg';
import pages from '../assets/pages.svg';
import Setting from '../assets/Setting.svg';
import Category from '../assets/Category.svg';
import bag from '../assets/bag.svg';
import User from '../assets/User.svg';
import tools from '../assets/tools.svg';
import post from '../assets/post.svg';
import moon from '../assets/moon.svg';
import door from '../assets/door.svg';

function Sidebar() {
    const info = [
        { name: "Dashboard", logo: home },
        { name: "Post", logo: post },
        { name: "Media", logo: media },
        { name: "Pages", logo: pages },
        { name: "Comments", logo: message },
        { name: "Appearance", logo: Category },
        { name: "Plugins", logo: bag },
        { name: "Users", logo: User },
        { name: "Settings", logo: Setting },
        { name: "Tools", logo: tools },
    ];

    return (
        <div className='h-[600px] flex justify-between flex-col w-[20vw] bg-[#031C30] fixed left-0 top-0 overflow-scroll sidebar'>
            <div className="w-full flex flex-col gap-20 justify-between min-h-screen p-6">
                {/* First  */}
                <div className="flex flex-col gap-6 items-start">
                    <img src={logo} alt="logo" />
                    <div className="flex flex-col w-full gap-2">
                        {info.map((item, index) => (
                            <div className="flex items-center p-2 pr-10 gap-4 w-full hover:bg-[#667A8A] rounded-sm cursor-pointer transition duration-200" key={index}>
                                <img src={item.logo} alt={item.name} className='size-[30px]'/>
                                <span className='text-[15px] font-bold text-[#EFF2F4]'>{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* second */}
                <div className="flex flex-col gap-4 w-full pb-10 ">
                    <div className="flex items-center justify-between w-full p-1">
                        <div className="flex gap-3 items-center">
                            <img src={moon} alt="moon"  className='size-[30px]'/>
                            <span className='text-white font-semibold text-[14px]'>Light Mode</span>
                        </div>
                    </div>
                    <div className="w-full bg-[#667A8A] h-full rounded-md p-2 flex gap-2 items-center">
                        <img src={door} alt="door"  className='size-[30px]'/>
                        <span className='text-white font-semibold text-[14px]'>Logout</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
