"use client"

import { useSession } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { MessageSquare, User } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface Chat {
    id: number;
    name: string;
    lastMessage: string;
    time: string;
    unread: number;
}

export default function MessagesPage() {
    const { data: session } = useSession()
    const [selectedChat, setSelectedChat] = useState<Chat | null>(null)

    const chats: Chat[] = [
        { id: 1, name: "Alice Johnson", lastMessage: "Is the car still available for tomorrow?", time: "10:30 AM", unread: 2 },
        { id: 2, name: "Bob Smith", lastMessage: "Perfect, see you at the pickup point!", time: "Yesterday", unread: 0 },
    ]

    const role = (session?.user as any)?.role || 'CUSTOMER'

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex flex-1 container mx-auto px-4 py-8 gap-8">
                <aside className="hidden lg:block w-64 shrink-0">
                    <DashboardSidebar role={role} />
                </aside>

                <main className="flex-1 flex gap-6 h-[70vh] rounded-xl border bg-card overflow-hidden shadow-sm">
                    {/* Chat List */}
                    <div className="w-80 border-r flex flex-col">
                        <div className="p-4 border-b">
                            <h2 className="font-bold flex items-center gap-2">
                                <MessageSquare className="h-5 w-5" /> Messages
                            </h2>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {chats.map(chat => (
                                <button
                                    key={chat.id}
                                    onClick={() => setSelectedChat(chat)}
                                    className={`w-full p-4 flex gap-4 text-left border-b transition-colors hover:bg-muted ${selectedChat?.id === chat.id ? 'bg-muted' : ''
                                        }`}
                                >
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <User className="h-5 w-5 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <p className="font-medium truncate">{chat.name}</p>
                                            <span className="text-[10px] text-muted-foreground shrink-0">{chat.time}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                                    </div>
                                    {chat.unread > 0 && (
                                        <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Chat Window */}
                    <div className="flex-1 flex flex-col bg-muted/10">
                        {selectedChat ? (
                            <>
                                <div className="p-4 border-b bg-card flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <User className="h-4 w-4 text-primary" />
                                    </div>
                                    <span className="font-medium">{selectedChat.name}</span>
                                </div>
                                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                    <div className="flex justify-start">
                                        <div className="max-w-[70%] p-3 rounded-2xl rounded-tl-none bg-card shadow-sm text-sm">
                                            {selectedChat.lastMessage}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 border-t bg-card">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            className="flex-1 px-4 py-2 text-sm border rounded-full bg-muted/50 focus:outline-none focus:ring-1 focus:ring-primary"
                                        />
                                        <Button size="sm" className="rounded-full px-6">Send</Button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                                <MessageSquare className="h-12 w-12 mb-4 opacity-20" />
                                <p>Select a conversation to start messaging</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}
