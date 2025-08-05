import {PageHeaderWrapper} from "@/components/Dashboard/PageHeader/PageHeader.styled";

const PageHeader = ({children}) => {
    return (
        <PageHeaderWrapper>
            {children}
        </PageHeaderWrapper>
    );
};

export default PageHeader;