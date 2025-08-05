import styled from "styled-components";
import Link from "next/link";

export const SidebarItemWrapper = styled(Link).attrs({
    className: `px-3 flex items-center gap-2.5 font-medium text-sm/6 h-10 rounded-md hover:bg-primary-100 hover:text-primary-500 w-full`
})``