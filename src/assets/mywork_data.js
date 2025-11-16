import project1_img from '../assets/website1 (1).png';
import project2_img from '../assets/website2fodeli.png'
import project3_img from '../assets/parallex.png'

const mywork_data = [
    {
        w_no: 1,
        w_name: "Web design",
        w_img: project1_img,
        buttons: [
            {
                label: "Get Code",
                url: "https://github.com/sebinbabu5555/yoga-master-website",
                bgColor: "#1ba098",
                textColor: "#051622"
            },
            {
                label: "View Project",
                url: "https://yoga-master-mu.vercel.app/",
                bgColor: "#deb992",
                textColor: "#051622"
            }
        ]
    },
    {
        w_no: 2,
        w_name: "Web design",
        w_img: project2_img,
        buttons: [
            {
                label: "Get Code",
                url: "https://github.com/sebinbabu5555/Foodeli",
                bgColor: "#1ba098",
                textColor: "#051622"
            },
            {
                label: "View Project",
                url: "https://foodeli-by-sebin.netlify.app/",
                bgColor: "#deb992",
                textColor: "#051622"
            }
        ]
    },
    {
        w_no: 3,
        w_name: "Web design",
        w_img: project3_img,
        buttons: [
            {
                label: "Get Code",
                url: "https://github.com/sebinbabu5555/parallax-scrolling-website",
                bgColor: "#1ba098",
                textColor: "#051622"
            },
            {
                label: "View Project",
                url: "https://parallax-scrolling-website-virid.vercel.app/",
                bgColor: "#deb992",
                textColor: "#051622"
            }
        ]
    },
    // Add more projects following the same structure
];

export default mywork_data;