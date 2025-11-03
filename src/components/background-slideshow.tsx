export default function BackgroundSlideshow() {
    const images = [
        "https://webapi.tjohncollege.com/GalleryImages/0223803265.jpg",
        "https://webapi.tjohncollege.com/GalleryImages/0221604857.jpg",
        "https://webapi.tjohncollege.com/GalleryImages/0222906083.jpg",
        "https://webapi.tjohncollege.com/GalleryImages/0223703938.jpg",
        "https://webapi.tjohncollege.com/GalleryImages/0223803096.jpg",
    ]
    return (
        <div className="background-slideshow">
            {images.map((img, index) => (
                <span key={index} style={{ backgroundImage: `url(${img})` }}></span>
            ))}
        </div>
    )
}
