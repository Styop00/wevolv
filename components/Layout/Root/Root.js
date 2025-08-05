import StyledComponentsRegistry from "@/providers/StyledComponentsRegistry";
import StoreProvider from "@/providers/StoreProvider";

const Root = async ({children}) => {
    return (
        <StyledComponentsRegistry>
            <StoreProvider>
                {children}
            </StoreProvider>
        </StyledComponentsRegistry>
    );
};

export default Root;
