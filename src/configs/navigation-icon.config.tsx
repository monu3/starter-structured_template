import {
    PiHouseLineDuotone,
    PiStudentDuotone,
    PiCalendarDuotone,
    PiChalkboardDuotone,
    PiChalkboardTeacherDuotone,
    PiFileTextDuotone,
    PiMoneyDuotone,
    PiNotebookDuotone,
    PiUserCircleDuotone,
    PiUserPlusDuotone,
    PiUsersDuotone,
    PiWalletDuotone,
    PiWarningCircleDuotone,
    PiListChecksDuotone,
    PiCheckSquareDuotone,
    PiBuildingDuotone,
} from 'react-icons/pi'

export type NavigationIcons = Record<string, JSX.Element>

const navigationIcon: NavigationIcons = {
    dashboard: <PiHouseLineDuotone />,
    studentManagement: <PiStudentDuotone />,
    students: <PiUsersDuotone />,
    admissions: <PiUserPlusDuotone />,
    studentAttendance: <PiListChecksDuotone />,

    teacherManagement: <PiChalkboardTeacherDuotone />,
    teachers: <PiUserCircleDuotone />,
    teacherAttendance: <PiCheckSquareDuotone />,
    roleManagement: <PiChalkboardDuotone />,
    timetable: <PiCalendarDuotone />,
    assignments: <PiNotebookDuotone />,

    feesManagement: <PiMoneyDuotone />,
    feeCollection: <PiWalletDuotone />,
    dueFees: <PiWarningCircleDuotone />,

    reports: <PiFileTextDuotone />,

    institute: <PiBuildingDuotone />
}

export default navigationIcon
