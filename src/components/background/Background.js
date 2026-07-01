import Aurora from "./Aurora";
import Grid from "./Grid";
import MouseGlow from "./MouseGlow";
import Noise from "./Noise";

export default function Background() {
    return (
        <>
            <Aurora />
            <Grid />
            <MouseGlow />
            <Noise />
        </>
    );
}