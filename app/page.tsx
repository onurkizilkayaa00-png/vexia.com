// The Atlantic 3 Aşamalı Scroll State'i
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 25) {
        setScrollStage(0); // En üst: Büyük V ve yazı logo alt alta ortalanmış
      } else if (y >= 25 && y < 90) {
        setScrollStage(1); // 1. Scroll: Üst siyah çizgi V logosunun üzerinden/ortasından geçer
      } else {
        setScrollStage(2); // 2. Scroll: Sticky header, V ikonu sol tarafa menünün yanına kayar, ortada yazı logo kalır
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
