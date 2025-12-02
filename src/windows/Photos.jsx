import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowsControls} from "#components/index.js";
import {gallery, photosLinks} from "#constants/index.js";
import useWindowStore from "#store/window.js";

const Photos = () => {
    const {openWindow} = useWindowStore()
    return (
        <>
            <div id="window-header">
                <WindowsControls target="photos" />
                <h2>Gallery</h2>
            </div>
            <div className="bg-white flex h-full">
                <div className="sidebar">
                    <h2>Photos</h2>
                    <ul>
                        {photosLinks.map(({id, icon, title}) => (
                            <li key={id}>
                                <img src={icon} alt={title} />
                                <p>{title}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                    <div className="gallery">
                        <ul>
                            {gallery.map(({id, img}) => (
                               <li key={id}
                                    onClick={() => {
                                        openWindow("imgfile", {
                                            id,
                                            name: "Gallery image",
                                            icon: "/images/image.png",
                                            kind: "File",
                                            FileType: "img",
                                            imageUrl: img,
                                        });
                                    }}
                                   //onClick={()=> openItem(item)}
                               >
                                   <img src={img} alt={`Gallery image ${id}`} />
                               </li>
                            ))}
                        </ul>
                    </div>
                </div>
        </>
    )
}

const PhotosWindow = WindowWrapper(Photos, "photos");
export default PhotosWindow;

