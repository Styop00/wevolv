import {PageHeaderLeftBoxWrapper} from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox.styled";
import Title from "@/components/UI/Title/Title";
import Description from "@/components/UI/Description/Description";

const HeaderLeftBox = ({children, title}) => {
    return (
        <PageHeaderLeftBoxWrapper>
            <Title>{title}</Title>
            <Description>
                {children}
            </Description>
        </PageHeaderLeftBoxWrapper>
    );
};

export default HeaderLeftBox;