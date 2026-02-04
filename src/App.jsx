import Data from "./components/Data";
import Mode from "./components/Mode";
import State from "./components/State";
import Ui from "./components/Ui";

export default function App() {
    return (
        <>
        <Data />
        <State />
        <Mode />
        <Ui name={"Jonh"} gender={'male'} image="/image.jpg" status={0} /> 
        <Ui name={"Zhongli"} gender={'male'} image="/image.jpg" status={1} /> 
        </>
    )
}