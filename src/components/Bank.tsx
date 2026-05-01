import {memo} from "react";

interface Props {
    info: {
        current: {name: string}
    }
}

const Bank = ({info}: Props) => {
    console.log(`Rendered Bank component with info: ${info.current.name}`)

    return (
        <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info.current.name}</h1>
    );
};

export default memo(Bank); // если пропс не изменился, компонент не ререндерится