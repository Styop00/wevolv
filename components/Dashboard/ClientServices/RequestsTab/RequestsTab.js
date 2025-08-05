import {HeaderActions, RequestsTabWrapper} from "@/components/Dashboard/ClientServices/RequestsTab/RequestsTab.styled";
import Button from "@/components/UI/Button/Button";
import PlusIcon from "@/public/icons/plus-icon.svg";
import SearchInput from "@/components/UI/Inputs/SearchInput/SearchInput";
import Empty from "@/components/UI/Empty/Empty";
import NoDataIcon from "@/public/icons/no-data/client-services.svg";

const RequestsTab = () => {
    return (
        <RequestsTabWrapper>
            <HeaderActions>
                <SearchInput inputProps={{
                    placeholder: 'Search by program or athlete name...'
                }}/>
                <Button variant={'purple-gradient'}> <PlusIcon/> Add Service</Button>
            </HeaderActions>
            <Empty icon={<NoDataIcon/>} title={'No Requests'} info={'When athletes reach out — be ready to deliver with clarity and care'}/>
        </RequestsTabWrapper>
    );
};

export default RequestsTab;