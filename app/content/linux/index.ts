import type { CourseModule } from "../types";
import { bashShellScripting } from "./bash-shell-scripting";
import { editingFilesInLinux } from "./editing-files-in-linux";
import { introductionToLinux } from "./introduction-to-linux";
import { linuxCommandLine } from "./linux-command-line";
import { linuxSoftwareManagement } from "./linux-software-management";
import { linuxUsersAndGroups } from "./linux-users-and-groups";
import { managingLinuxFilePermissions } from "./managing-linux-file-permissions";
import { managingLinuxLogFiles } from "./managing-linux-log-files";
import { managingLinuxProcesses } from "./managing-linux-processes";
import { managingLinuxServices } from "./managing-linux-services";
import { theBashShell } from "./the-bash-shell";
import { workingWithFilesInLinux } from "./working-with-files-in-linux";
import { workingWithLinuxCommands } from "./working-with-linux-commands";
import { workingWithTheLinuxFileSystem } from "./working-with-the-linux-file-system";

export const linux: CourseModule = {
  slug: "linux",
  title: "Linux",
  description:
    "ใช้ Linux ผ่าน command line ตั้งแต่คำสั่งแรก จัดการไฟล์ ผู้ใช้ และสิทธิ์ ไปจนถึงดูแล service อ่าน log และเขียนสคริปต์",
  lessons: [
    introductionToLinux,
    linuxCommandLine,
    linuxUsersAndGroups,
    editingFilesInLinux,
    workingWithTheLinuxFileSystem,
    workingWithFilesInLinux,
    managingLinuxFilePermissions,
    workingWithLinuxCommands,
    managingLinuxProcesses,
    managingLinuxServices,
    theBashShell,
    bashShellScripting,
    linuxSoftwareManagement,
    managingLinuxLogFiles,
  ],
};
