"use client"
import React, {Component, JSX, ReactNode} from 'react';
import {
    Navbar,
    NavbarBrand,
    Avatar,
    Dropdown,
    Sidebar,
    SidebarItem,
    SidebarItemGroup,
    SidebarCollapse,
    Button,
    Badge, DropdownHeader, DropdownItem, DropdownDivider, SidebarItems
} from 'flowbite-react';
import {
    // Heroicons
    HiChartPie,
    HiClock,
    HiCog,
    HiLogout,
    HiBell,
    HiMenu,
    HiX
} from 'react-icons/hi';
import QueryClientAppProvider from "@amw/employee-app/cores/providers/query-client";

// Material Design Icons

// Bootstrap Icons

// Feather Icons

interface LayoutProps {
    children: ReactNode;
    locale: string
}

interface LayoutState {
    sidebarOpen: boolean;
    notifications: number;
}

class HRISAttendanceLayout extends Component<LayoutProps, LayoutState> {
    constructor(props: LayoutProps) {
        super(props);
        this.state = {
            sidebarOpen: false,
            notifications: 5
        };
        console.warn(props.locale)
    }

    toggleSidebar = (): void => {
        this.setState(prevState => ({
            sidebarOpen: !prevState.sidebarOpen
        }));

    };

    closeSidebar = (): void => {
        this.setState({ sidebarOpen: false });
    };

    renderTopNavbar(): JSX.Element {
        return (
            <Navbar fluid className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
                <div className="px-3 py-3 lg:px-5 lg:pl-3 w-full ">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center justify-start">
                            <Button
                                onClick={this.toggleSidebar}
                                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                                color="gray"
                                size="sm"
                            >
                                <span className="sr-only">Open sidebar</span>
                                <HiMenu className="w-6 h-6" />
                            </Button>
                            <NavbarBrand href={`${this.props.locale}/dashboard`} className="flex ml-2 md:mr-24">
                                <div className="flex items-center">
                                    <HiClock className="h-8 w-8 text-blue-600 mr-3" />
                                    <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white">
                                        HRIS
                                      </span>
                                </div>
                            </NavbarBrand>
                        </div>

                        <div className="flex items-center">
                            <div className="flex items-center ml-3">
                                {/* Notifications */}
                                <Button
                                    color="gray"
                                    className="relative p-2 mr-1 text-gray-500 rounded-lg hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
                                    size="sm"
                                >
                                    <span className="sr-only">View notifications</span>
                                    <HiBell className="w-5 h-5" />
                                    {this.state.notifications > 0 && (
                                        <Badge
                                            color="failure"
                                            size="sm"
                                            className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full dark:border-gray-900"
                                        >
                                            {this.state.notifications}
                                        </Badge>
                                    )}
                                </Button>

                                {/* User Dropdown */}
                                <Dropdown
                                    arrowIcon={false}
                                    inline
                                    label={
                                        <Avatar
                                            alt="User settings"
                                            img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                                            rounded
                                            size="sm"
                                        />
                                    }
                                >
                                    <DropdownHeader>
                                        <span className="block text-sm">Admin User</span>
                                        <span className="block truncate text-sm font-medium">admin@company.com</span>
                                    </DropdownHeader>
                                    <DropdownItem href={`/${this.props.locale}/profile/form`} icon={HiCog}>Settings</DropdownItem>
                                    <DropdownDivider />
                                    <DropdownItem icon={HiLogout}>Sign out</DropdownItem>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                </div>
            </Navbar>
        );
    }

    renderSidebar(){
        return (
            <>
                {/* Mobile overlay */}
                {this.state.sidebarOpen && (
                    <div
                        className="fixed inset-0 z-20 bg-gray-900 bg-opacity-50 sm:hidden"
                        onClick={this.closeSidebar}
                    />
                )}

                {/* Sidebar */}
                <aside
                    className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform bg-white border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700 ${
                        this.state.sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } sm:translate-x-0`}
                >
                    <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
                        {/* Close button for mobile */}
                        <Button
                            onClick={this.closeSidebar}
                            className="sm:hidden absolute top-3 right-3 p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white"
                            color="gray"
                            size="sm"
                        >
                            <HiX className="w-5 h-5" />
                        </Button>

                        <Sidebar aria-label="Default sidebar example">
                            <SidebarItems>
                                <SidebarItemGroup>
                                    <SidebarItem href={`/${this.props.locale}/dashboard/home`} icon={HiChartPie}>
                                        Dashboard
                                    </SidebarItem>
                                    <SidebarCollapse label={"Employees"} icon={HiClock}>
                                        <SidebarItem href={`/${this.props.locale}/employee/list`}>
                                            List
                                        </SidebarItem>
                                    </SidebarCollapse>
                                    <SidebarCollapse label={"Attendance"} icon={HiClock}>
                                        <SidebarItem href={`/${this.props.locale}/attendance/request`}>
                                            Attendance Request
                                        </SidebarItem>
                                    </SidebarCollapse>
                                    <SidebarCollapse label={"Roles"} icon={HiClock}>
                                        <SidebarItem href={`/${this.props.locale}/roles/list`}>
                                            List
                                        </SidebarItem>
                                    </SidebarCollapse>
                                </SidebarItemGroup>
                            </SidebarItems>
                        </Sidebar>
                    </div>
                </aside>
            </>
        );
    }


    override render(): any {
        return (
            <QueryClientAppProvider>
                <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
                    {this.renderTopNavbar()}
                    {this.renderSidebar()}

                    <div className="p-4 sm:ml-64 mt-6">
                        <div
                            className="p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700 mt-14">
                            {/* Main Content Area */}
                            <main className="h-full">
                                {this.props.children}
                            </main>
                        </div>
                    </div>
                </div>
            </QueryClientAppProvider>

        );
    }
}

export default HRISAttendanceLayout;