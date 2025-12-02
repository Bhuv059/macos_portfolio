import gsap from "gsap";
import Draggable from "gsap/Draggable";

import {Dock, Navbar, Welcome} from "#components";
import {Resume, Safari, Terminal, Finder, Text, ImageContent, ContactWindow} from "#windows";

gsap.registerPlugin(Draggable);

const App = () => {
    return (
            <main>
                <Navbar />
                <Welcome />
                <Dock />
                <Terminal />
                <Safari />
                <Resume />
                <Finder />
                <Text />
                <ImageContent />
                <ContactWindow   />

            </main>
    )
}
export default App
