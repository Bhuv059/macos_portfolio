import gsap from "gsap";
import Draggable from "gsap/Draggable";

import {Dock, Navbar, Welcome, Home} from "#components";
import {Resume, Safari, Terminal, Finder, Text, ImageContent, ContactWindow, Photos} from "#windows";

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
                <Home  />
                <Photos  />

            </main>
    )
}
export default App
