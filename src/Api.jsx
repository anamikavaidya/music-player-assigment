import React, { useEffect, useState } from "react";

const Carousel = () => {
    const [images, setImages] = useState([]);

    useEffect(() => {
        fetch("https://picsum.photos/v2/list?limit=10")
            .then((res) => res.json())
            .then((data) => setImages(data))
    }, []);

    return (
        <div className="carousel-container">
            <div className="carousel-track">
                {images.map((img) => (
                    <div className="carousel-slide" key={img.id}>
                        <img
                            src={`https://picsum.photos/id/${img.id}/800/500`}
                            alt={img.author}
                        />
                        <p className="carousel-author">{img.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Carousel;