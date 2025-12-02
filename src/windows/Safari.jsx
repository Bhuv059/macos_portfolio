import React from 'react'
import {WindowsControls} from "#components";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {ChevronLeft, ChevronRight, PanelLeft, ShieldHalf, Search, Plus, Copy, Share, MoveRight} from "lucide-react";
import {blogPosts} from "#constants/index.js";

const Safari = () => {
    return (
            <>
               <div id="window-header">
                   <WindowsControls target="safari" />

                   <PanelLeft className="ml-10 icon" />

                   <div className="flex items-center gap-1 ml-4">
                       <ChevronLeft className="icon"/>
                       <ChevronRight className="icon"/>
                   </div>

                   <div className="flex flex-1 items-center gap-3 ml-5">
                        <ShieldHalf className="icon" />
                        <div className="search" >
                            <Search className="icon" />
                            <input type="text"
                                className="flex-1"
                                placeholder="Search..."
                            />
                        </div>
                   </div>

                   <div className="flex items-center gap-5">
                       <Share className="icon"/>
                       <Plus className="icon"/>
                       <Copy className="icon"/>
                   </div>
                </div>

                <div className="blog">
                    <h2>My Developer Blog</h2>
                    <div className="space-y-8">
                        {blogPosts.map(({id, image, title, date, link })=>(

                            <div key={id} className="blog-post">
                                <div className="col-span-2">
                                    <img src={image} alt={title}/>
                                </div>
                                <div className="content">
                                    <p>{date}</p>
                                    <h3>{title}</h3>
                                    <a href={link} target="_blank"  rel="noopener noreferrer">
                                        Check out the full post <MoveRight className="icon-hover" />

                                    </a>
                                </div>
                            </div>

                        ))}

                    </div>

                </div>

             </>
    )

}

const SafariWindow = WindowWrapper(Safari, "safari");
export default SafariWindow;
