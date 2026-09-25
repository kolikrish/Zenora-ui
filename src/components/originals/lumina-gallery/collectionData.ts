export interface CollectionItem {
    title: string;
    img: string;
}

export const defaultCollection: CollectionItem[] = [
    { title: "Neon Horizon", img: "/lumina-gallery/img1.jpg" },
    { title: "Cybernetic Core", img: "/lumina-gallery/img2.jpg" },
    { title: "Quantum Prism", img: "/lumina-gallery/img3.jpg" },
    { title: "Synthwave Sunset", img: "/lumina-gallery/img4.jpg" },
    { title: "Celestial Sphere", img: "/lumina-gallery/img5.jpg" },
    { title: "Aetherial Realm", img: "/lumina-gallery/img6.jpg" },
    { title: "Metropolis 2099", img: "/lumina-gallery/img7.jpg" },
    { title: "Neural Nexus", img: "/lumina-gallery/img8.jpg" },
    { title: "Vaporwave Vista", img: "/lumina-gallery/img9.jpg" },
    { title: "Bioluminescent Bloom", img: "/lumina-gallery/img10.jpg" },
    { title: "Monolith Prime", img: "/lumina-gallery/img11.jpg" },
    { title: "Orbital Eclipse", img: "/lumina-gallery/img12.jpg" },
    { title: "Hyperion Tower", img: "/lumina-gallery/img13.jpg" },
    { title: "Solar Flare", img: "/lumina-gallery/img14.jpg" },
    { title: "Chrono Catalyst", img: "/lumina-gallery/img15.jpg" },
];

export const defaultConfig = {
    imageCount: 25,
    radius: 275,
    sensitivity: 500,
    effectFalloff: 250,
    cardMoveAmount: 50,
    lerpFactor: 0.15,
};

export default defaultCollection;

