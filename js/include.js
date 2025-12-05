function includeHTML(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).outerHTML = data;

      // ✅ Run extra code only if this is the header
      if (id === "header-section" && file === "Header.html") {
        const hamburger = document.querySelector('.hamburger');
        const navList = document.querySelector('.nav-list');

        if (hamburger && navList) {
          hamburger.addEventListener('click', () => {
            navList.classList.toggle('active');
          });
        }
      }
    });
}



function renderIntroSection(containerId, bgImage, heading, subText) {
  document.getElementById(containerId).outerHTML = `
    <div class="intro_aboutus" style="--bg-img: url('${bgImage}')">
      <div class="intro_aboutus_content">
        <p class="text_size_50 section_named_heading font_type_Two">${heading}</p>
        <p class="text_size_16P6 section_named_text">${subText}</p>
      </div>  
    </div>
  `;
}


const filterBtns = document.querySelectorAll(".filter-btn");
        const items = document.querySelectorAll(".gallery-item");

        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
            // Remove "active" from all
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            items.forEach(item => {
                if (filter === "all" || item.classList.contains(filter)) {
                item.style.display = "block";
                } else {
                item.style.display = "none";
                }
            });
            });
        });


// function initMap() {
//       const location = { lat: 40.7128, lng: -74.0060 }; // Example: New York
//       const map = new google.maps.Map(document.getElementById("map"), {
//         zoom: 12,
//         center: location,
//         styles: [ // grayscale style
//           { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
//           { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
//           { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
//           { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
//         ]
//       });

//       const marker = new google.maps.marker.AdvancedMarkerElement({
//   position: location,
//   map: map,
//   title: "Our Office",
// });

//     }




// function renderCardWithImageRight(containerId, bgImage, heading, subText) {
//   document.getElementById(containerId).outerHTML = `
//       <div class="first_card_container">
//         <div class="first_card_container_left">
            
//         </div>
//         <div class="first_card_container_right">
//             <img src=${} alt="image">
//         </div>
//     </div>
//   `;
// }





function renderCardSection(containerId, ringImg, heading, iconImg, paragraph, rightImg) {
  document.getElementById(containerId).outerHTML = `
    <div class="first_card_container all-div-margin">
      <div class="first_card_container_left">
        <div class="first_left_intermediate">
          <img class="first_image" src="${ringImg}" alt="ring">
          <p class="text_size_37P5 font_type_Two" style="color: #121D27;">${heading}</p>
          <img class="second_image" src="${iconImg}" alt="icon">
          <p class="text_size_16P6 card_main_paragraph">${paragraph}</p>
        </div>
      </div>
      <div class="first_card_container_right">
        <img src="${rightImg}" alt="image">
      </div>
    </div>
  `;
}


function renderCardSectionWhichHasLeftImage(containerId, ringImg, heading, iconImg, paragraph, leftImg)
{
  document.getElementById(containerId).outerHTML = `
  <div class="first_card_container all-div-margin">
      <div class="second_card_container_left">
        <img src="${leftImg}" alt="image">
      </div>
      <div class="second_card_container_right">
        <div class="first_left_intermediate">
          <img class="first_image" src="${ringImg}" alt="ring">
          <p class="text_size_37P5 font_type_Two" style="color: #121D27;">${heading}</p>
          <img class="second_image" src="${iconImg}" alt="icon">
          <p class="text_size_16P6 card_main_paragraph">${paragraph}</p>
        </div>
      </div>
    </div>
  `;
}




function renderTakeATourSectionVersionTwo(containerId)
{
  document.getElementById(containerId).outerHTML=`
  <div class="take_a_tour div_padding_35 margin_bottom_145">
      <div class="take_a_tour_top">
        <p class="text_size_18P33" style="color: #C5A572;">Take A Tour</p> 
        <p class="text_size_37P5 font_type_Two" style="color: #121D27;">Our Happy Moments</p> 
      </div> 
      <div class="take_a_tour_bottom"> 
        <img src="./img/services/sg2.png" alt="sg1"> 
        <img src="./img/services/sg1.png" alt="sg2"> 
        <img src="./img/services/sg3.png" alt="sg3"> 
        <img src="./img/services/sg4.png" alt="sg4"> 
      </div>
  </div>`;
}


function renderTakeATourSectionVersionOne(containerId)
{
  document.getElementById(containerId).outerHTML=`
  <div class="take_a_tour div_padding_35 margin_bottom_145">
      <div class="take_a_tour_top">
        <p class="text_size_18P33" style="color: #C5A572;">Take A Tour</p> 
        <p class="text_size_37P5 font_type_Two" style="color: #121D27;">Our Restaurant Gallery</p> 
      </div> 
      <div class="take_a_tour_bottom"> 
        <img src="./img/g4.png" alt="g4"> 
        <img src="./img/G3.png" alt="g3"> 
        <img src="./img/G2.png" alt="g2"> 
        <img src="./img/G1.png" alt="g1"> 
      </div>
  </div>`;
}