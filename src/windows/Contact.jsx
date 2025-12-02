import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowsControls} from "#components/index.js";
import {socials} from "#constants/index.js";

const Contact = () => {
    return (
        <>
            <div id="window-header">
                <WindowsControls target="contact" />
                <h2>Reach Out</h2>
            </div>
            <div className="p-5 space-y-5">
                <img src="/images/adrian.jpg" alt="Adrian" className="w-20 rounded-circle" />
                <h3> Let's Connect</h3>
                <p>Got an idea? A bug to squash? Or just wanna talk tech? I'm in</p>
                <ul>
                    {socials.map(({id, bg, link, icon, text }) => (
                        <li key={id} style={{ backgroundColor: bg }}>
                            <a href={link} target="_blank" rel="noopener noreferrer" title={text}>
                                <img    src={icon} className="size-5"  alt={text} />
                                <p>{text}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

const ContactWindow = WindowWrapper(Contact, "contact")
export default ContactWindow

