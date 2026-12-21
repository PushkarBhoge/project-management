import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Snowfall from "react-snowfall";

const DEFAULT_WIND = [-0.5, 2.0];
const DEFAULT_SPEED = [1.0, 3.0];

const SnowfallOverlay = () => {
    const { theme, snowEnabled } = useSelector((state) => state.theme);
    const isDark = theme === "dark";

    const [wind, setWind] = useState(DEFAULT_WIND);
    const [speed, setSpeed] = useState(DEFAULT_SPEED);

    const lastPosRef = useRef({ x: null, y: null });
    const targetWindRef = useRef(0);
    const targetBoostRef = useRef(0);
    const resetTimerRef = useRef(null);
    const rafRef = useRef(null);

    useEffect(() => {
        if (!snowEnabled) return;

        const scheduleUpdate = () => {
            if (rafRef.current) return;
            rafRef.current = requestAnimationFrame(() => {
                const gust = targetWindRef.current;
                const boost = targetBoostRef.current;
                setWind([gust - 0.8, gust + 1.8]);
                setSpeed([1.0 + boost * 0.4, 3.0 + boost]);
                rafRef.current = null;
            });
        };

        const handleMouseMove = (e) => {
            const last = lastPosRef.current;
            const centerOffset = ((e.clientX / window.innerWidth) - 0.5) * 3;

            let velocityX = 0;
            let moveSpeed = 0;
            if (last.x !== null && last.y !== null) {
                const dx = e.clientX - last.x;
                const dy = e.clientY - last.y;
                velocityX = Math.max(-5, Math.min(5, dx * 0.2));
                moveSpeed = Math.min(2.5, Math.hypot(dx, dy) * 0.04);
            }

            lastPosRef.current = { x: e.clientX, y: e.clientY };
            targetWindRef.current = centerOffset + velocityX;
            targetBoostRef.current = moveSpeed;
            scheduleUpdate();

            clearTimeout(resetTimerRef.current);
            resetTimerRef.current = setTimeout(() => {
                targetWindRef.current = 0;
                targetBoostRef.current = 0;
                setWind(DEFAULT_WIND);
                setSpeed(DEFAULT_SPEED);
            }, 600);
        };

        const handleMouseLeave = () => {
            lastPosRef.current = { x: null, y: null };
            clearTimeout(resetTimerRef.current);
            setWind(DEFAULT_WIND);
            setSpeed(DEFAULT_SPEED);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
            clearTimeout(resetTimerRef.current);
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
                rafRef.current = null;
            }
        };
    }, [snowEnabled]);

    if (!snowEnabled) return null;

    return (
        <Snowfall
            color={isDark ? "#dee4fd" : "#94a3b8"}
            snowflakeCount={90}
            wind={wind}
            speed={speed}
            style={{
                position: "fixed",
                width: "100vw",
                height: "100vh",
                pointerEvents: "none",
                zIndex: 50,
            }}
        />
    );
};

export default SnowfallOverlay;
