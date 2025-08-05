import {
    MyServiceBoxStyled, ServiceBoxDataWrapper,
    ServiceBoxFooter, ServiceBoxFooterItem, ServiceBoxWrapper
} from "@/components/Dashboard/ClientServices/MyServiceBox/MyServiceBox.styled";
import Title from "@/components/UI/Title/Title";
import Description from "@/components/UI/Description/Description";
import UserIcon from "@/public/icons/person-icon.svg";
import LanguagesIcon from "@/public/icons/languages.svg";
import WalletIcon from "@/public/icons/wallet.svg";
import DottedActions from "@/components/UI/DottedActions/DottedActions";

const MyServiceBox = ({service}) => {
    const actions = [
        {
            label: 'Duplicate',
            onClick: () => {}
        },
        {
            label: 'Edit',
            onClick: () => {}
        },
        {
            label: 'Hide from feed',
            onClick: () => {}
        },
        {
            label: 'Delete',
            danger: true,
            onClick: () => {}
        },
    ]
    return (
        <MyServiceBoxStyled>
            <ServiceBoxWrapper>
                <ServiceBoxDataWrapper>
                    <Title>
                        {service.title}
                    </Title>
                    <Description size={'sm'}>{service.description}</Description>
                </ServiceBoxDataWrapper>
                <ServiceBoxFooter>
                    <ServiceBoxFooterItem>
                        <UserIcon />
                        {service.user}
                    </ServiceBoxFooterItem>
                    <ServiceBoxFooterItem>
                        <LanguagesIcon />
                        {service.languages.join(', ')}
                    </ServiceBoxFooterItem>
                    <ServiceBoxFooterItem>
                        <WalletIcon />
                        {service.price}
                    </ServiceBoxFooterItem>
                </ServiceBoxFooter>
            </ServiceBoxWrapper>

            <DottedActions actions={actions}/>
        </MyServiceBoxStyled>
    );
};

export default MyServiceBox;