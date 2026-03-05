function heroSectionAnimation() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            scroller: "body",
            marker: true,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            pin: true
        }
    })

    tl.to(".vid", {
        width: 100 + "vw",
        height: 100 + "vh",
    }, 0)

    tl.to(".left h1", {
        x: 100
    }, 0)

    tl.to(".right h1", {
        x: -100
    }, 0)
}

heroSectionAnimation();