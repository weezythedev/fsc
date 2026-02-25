"use client"

import Image from "next/image"

export default function Home() {
    const contractAddress = "BPJivqTmLmLDjfSn71gp8XaFYDXxNUuM85pMEWAcpump"

    const copyToClipboard = () => {
        navigator.clipboard.writeText(contractAddress)
    }

    return (
        <div className="bg-black text-white font-sans">
            <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                    <Image
                        src="/logo.jpeg"
                        alt="FSC Logo"
                        width={40}
                        height={40}
                        className="rounded-full"
                    />
                    <span className="text-xl font-bold tracking-tighter">$FSC</span>
                </div>
                
                <nav>
                    <ul className="flex space-x-8 text-sm font-medium uppercase tracking-widest">
                        <li>
                            <a href="#" className="hover:text-blue-400 transition-colors">
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition-colors">
                                Links
                            </a>
                        </li>
                    </ul>
                </nav>

                <div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105 cursor-pointer">
                        BUY $FSC NOW
                    </button>
                </div>
            </header>

            <main className="relative h-screen flex items-center justify-center overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute top-0 left-0 w-full h-full object-cover z-0 scale-105"
                >
                    <source
                        src="/hero-video.mp4"
                        type="video/mp4"
                    />
                    Your browser does not support the video tag.
                </video>
                
                <div className="absolute inset-0 bg-black/40 z-10"></div>

                <div className="relative z-20 flex flex-col items-center px-4 max-w-4xl text-center">
                    <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter mb-8 animate-bounce drop-shadow-2xl">
                        SPIN THE CAT
                        <br />
                        <span className="text-blue-500">$FSC</span>
                    </h2>

                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-2xl shadow-2xl">
                        <p className="text-xs uppercase tracking-[0.2em] text-blue-300 font-bold mb-3">
                            Official Contract Address
                        </p>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-black/30 p-4 rounded-xl border border-white/10">
                            <code className="text-sm md:text-base font-mono break-all text-gray-300">
                                {contractAddress}
                            </code>
                            <button
                                onClick={copyToClipboard}
                                className="whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-3 rounded-lg transition-all active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                            >
                                COPY CA
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="flex flex-col items-center justify-center p-6 bg-black border-t border-gray-800">
                <Image
                    src="/tiktokss2.png"
                    alt="User Screenshot"
                    width={200}
                    height={100}
                    className="rounded-lg mb-4"
                />
                <div className="flex space-x-6">
                    <a
                        href="https://x.com/i/communities/2023871517847613446"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-400"
                    >
                        Twitter
                    </a>
                    <a
                        href="https://dexscreener.com/solana/eualjtkyn84oy3vhapmtbf1zupzmzm2veajhun1t5a6b"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-400"
                    >
                        Dexscreener
                    </a>
                    <a
                        href="https://www.tiktok.com/@fsconsol"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-400"
                    >
                        TikTok
                    </a>
                </div>
            </footer>
        </div>
    )
}
