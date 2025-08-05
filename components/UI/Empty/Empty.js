import {EmptyBoxInfoWrapper, EmptyBoxWrapper} from "@/components/UI/Empty/Empty.styled";
import Title from "@/components/UI/Title/Title";
import Description from "@/components/UI/Description/Description";

const Empty = ({icon, title, info}) => {
    return (
        <EmptyBoxWrapper>
            {icon}
            <EmptyBoxInfoWrapper>
                <Title color={'secondary'}>{title}</Title>
                <Description color={'secondary'}>{info}</Description>
            </EmptyBoxInfoWrapper>
        </EmptyBoxWrapper>
    );
};

export default Empty;