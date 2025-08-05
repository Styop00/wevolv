import {AccountBox, Avatar, InfoWrapper, TitleStyled} from "@/components/Dashboard/Account/Account.styled";
import Description from "@/components/UI/Description/Description";
import DefaultAvatar from "@/public/images/avatar-default.png"

const Account = () => {
    return (
        <AccountBox>
            <Avatar src={DefaultAvatar} alt={'#'} width={32} height={32}/>
            <InfoWrapper>
                <TitleStyled>John Smith</TitleStyled>
                <Description size={'xs'}>johnsmith@gmail.com</Description>
            </InfoWrapper>
        </AccountBox>
    );
};

export default Account;