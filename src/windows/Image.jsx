import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { WindowsControls } from "#components/index.js";
import useWindowStore from "#store/window.js";

const ImageContent = () => {
    const { windows } = useWindowStore();
    const data = windows.imgfile?.data; // key for image windows
    console.log(data);
    if (!data) return null;


    const { name, imageUrl } = data;

    return (
        <>
            <div id="window-header">
                <WindowsControls target="imgfile" />
                <h2>{name}</h2>
            </div>

            <div className="p-5 bg-white flex justify-center">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={name}
                        className="max-w-full max-h-[80vh] rounded shadow"
                    />
                ) : (
                    <p className="text-gray-500">No image available</p>
                )}
            </div>
        </>
    );


};

const ImageWindow = WindowWrapper(ImageContent, "imgfile");
export default ImageWindow;
