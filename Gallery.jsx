import React from 'react'

const Gallery = () =>  {
  const gallery = [
    "https://bigbodies.com/ImagesUpload/1c563fc0-1b01-40f9-9559-4396218ff890.jpeg",
    "https://img.freepik.com/premium-photo/hardy-man-doing-exercise-with-heavy-bar_136403-4224.jpg",
    "https://static.vecteezy.com/system/resources/thumbnails/008/458/798/small_2x/activity-and-motion-is-life-of-gorgeous-blonde-woman-in-the-gym-at-her-weekend-time-photo.jpg",
    "https://th.bing.com/th/id/R.c09941a9aa552d42d0b68289446f6e2c?rik=je4ffHzoK%2fOkAg&riu=http%3a%2f%2fwww.guysgab.com%2fwp-content%2fuploads%2f2018%2f06%2fman-doing-pushups-at-gym.jpg&ehk=SbNrk3GcmfVM24dpD8m%2bn%2f8oDAyLGvBtVnxwrFeu8aA%3d&risl=&pid=ImgRaw&r=0",
    "https://static.vecteezy.com/system/resources/previews/026/781/389/large_2x/gym-interior-background-of-dumbbells-on-rack-in-fitness-and-workout-room-photo.jpg",
    "https://tse4.mm.bing.net/th/id/OIP.e0OvTpvqxEHG-8BNqmtbfQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://static.vecteezy.com/system/resources/previews/026/727/090/large_2x/gym-equipment-illustration-background-landscape-free-photo.jpg",
    "https://cdn.pixabay.com/photo/2023/07/05/10/56/gym-8108019_1280.png",
  ];
  return (
  <section className='gallery'>
    <h1>BETTER BEATS BEST</h1>
    <div className="images">
      <div>
        {
        gallery.slice(0, 3).map((element, index) => (
          <img key={index} src={element} alt="galleryImage" />
        ))
        }
        {
        gallery.slice(3, 6).map((element, index) => (
          <img key={index} src={element} alt="galleryImage" />
        ))
        }
        {
        gallery.slice(6, 9).map((element, index) => (
          <img key={index} src={element} alt="galleryImage" />
        ))
        }
      
      
    
      </div>
    </div>
  </section>  
  );
};

export default Gallery;
