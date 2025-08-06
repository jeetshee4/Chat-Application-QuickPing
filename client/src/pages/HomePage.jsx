import React, { useContext, useState } from 'react'
import Sidebar from '../components/Sidebar'
import RightSidebar from '../components/RightSidebar'
import ChatContainer from '../components/ChatContainer'
import { ChatContext } from '../../context/ChatContext'

const HomePage = () => {

    const { selectedUser } = useContext(ChatContext); // use from context


    return (
        <div className="border w-full h-screen sm:px-[15%] sm:py-[5%]">
            <div className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-[100%] grid grid-cols-1 relative ${selectedUser ? 'md:grid-cols-[250px_1fr_250px] xl:grid-cols-[280px_1fr_280px]' : 'md:grid-cols-[250px_1fr]' }`}>
                <Sidebar />
                <ChatContainer />
                {selectedUser && <RightSidebar />}
            </div>

        </div>
    )
}

export default HomePage

