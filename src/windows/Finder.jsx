import WindowsControls from "#components/WindowsControls.jsx";
import {Search} from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import useLocationStore from "#store/location.js";
import {locations } from "#constants/index.js"
import clsx from "clsx";
import useWindowStore from "#store/window.js";
import ImageWindow from "#windows/Image.jsx";

const Finder = () => {

    const {openWindow} = useWindowStore();
    const {activeLocation, setActiveLocation} = useLocationStore()

    const openItem = (item) => {
        if(item.fileType === "pdf") return  openWindow("resume");
        if(item.kind === "folder") return  setActiveLocation(item);
        if(["fig","url"].includes(item.fileType) && item.href) return window.open(item.href, "_blank");
        /*if(["png","jpg","jpeg","gif","svg"].includes(item.fileType)) {
            return openWindow("imgfile", {
                ...item,
                image: item.href // make sure image path is in "image" key
            });
        }*/
        openWindow(`${item.fileType}${item.kind}`, item);

    }

    const renderList = (name, items) =>(
        <div>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li key={item.id} onClick={()=> setActiveLocation(item)} className={clsx(item.id === activeLocation.id ? "active" : "not-active",)}>
                        <img src={item.icon} className="w-4" alt={item.name} />
                        <p className="text-sm font-medium truncate">{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    )

    return (
        <>
            <div id="window-header">
                <WindowsControls target="finder" />
                <Search className="icon" />
            </div>

            <div className="bg-white flex h-full">
                <div className="sidebar">
                    {renderList("Favorites",Object.values(locations))}
                    {renderList("My Projects",Object.values(locations.work.children))}
                </div>

                <ul className="content" >
                    {activeLocation?.children.map((item) => (
                        <li key={item.id} onClick={()=> openItem(item)} className={item.position}>
                            <img src={item.icon}  alt={item.name} />
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>

        </>
    )
}

const FinderWindow = WindowWrapper(Finder, "finder")
export default FinderWindow;

