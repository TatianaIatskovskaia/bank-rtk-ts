import {memo} from "react";

interface Props {
    index: number;
    info: (index: number) => (
        {name: string}
    );
}

const Bank = ({info, index}: Props) => {
    console.log(`Rendered Bank component with info: ${info(index).name}`)

    return (
        <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info(index).name}</h1>
    );
};

export default memo(Bank); // если пропс не изменился, компонент не ререндерится