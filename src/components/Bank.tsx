import {memo} from "react";

interface Props {
    info: {
        name: string
    }
}

const Bank = ({info}: Props) => {
    console.log(`Rendered Bank component with info: ${info.name}`)

    return (
        <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info.name}</h1>
    );
};

export default memo(Bank); // если пропс не изменился, компонент не ререндерится