import DashboardWrapper from "@/components/Dashboard/DashboardWrapper/DashboardWrapper";

const DashboardLayout = ({children, header = null}) => {
    return (
        <DashboardWrapper header={header}>
            {children}
        </DashboardWrapper>
    );
};

export default DashboardLayout;
