from database import DatabaseManager, ProjectData
from typing import Optional


class ProjectSystem:
    def __init__(self):
        self.db = DatabaseManager()

    def get_int_input(self, user_input: str) -> int:
        while True:
            try:
                return int(input(user_input))
            except ValueError:
                print("Invalid input. Please enter a positive number.")

    def get_optional_input(self, user_input: str) -> Optional[str]:
        val = input(f"{user_input} (or press Enter to skip): ").strip()
        return val if val else None

    def get_cleaned_names(self, user_input: str) -> str:
        raw_input = input(user_input)
        names = [name.strip().replace(".", " ") for name in raw_input.split(",")]
        return ", ".join(names)

    def get_cleaned_guide(self, user_input: str) -> str:
        raw_input = input(user_input).strip()
        prefixes = ("Dr.", "Mr.", "Mrs.", "Ms.")
        processed_input = raw_input
        for p in prefixes:
            processed_input = processed_input.replace(p, p + " ")
        words = processed_input.split()
        cleaned_words = []
        for word in words:
            if word.title() in prefixes:
                cleaned_words.append(word.title())
            else:
                cleaned_words.append(word.replace(".", " "))
        return " ".join(cleaned_words).replace("  ", " ").strip()

    def main_menu(self):
        while True:
            print("\nPROJECT REGISTRATION SYSTEM")
            print("1. Register New Project")
            print("2. View All Projects")
            print("3. Search by Student Name")
            print("4. Update Project Status")
            print("5. Delete Project Record")
            print("6. Exit")

            choice = input("\nSelect an option (1-6): ")
            match choice:
                case "1":
                    data: ProjectData = {
                        "title": input("Project Title: "),
                        "guide": self.get_cleaned_guide("Guide Name: "),
                        "students": self.get_cleaned_names(
                            "Student Names (comma separated): "
                        ),
                        "batch": self.get_int_input("Batch Number: "),
                        "r1": self.get_optional_input("Review 1 Date (YYYY-MM-DD): "),
                        "r2": self.get_optional_input("Review 2 Date (YYYY-MM-DD): "),
                        "final": self.get_optional_input(
                            "Final Review Date (YYYY-MM-DD): "
                        ),
                    }
                    self.db.register_project(data)

                case "2":
                    projects = self.db.fetch_all_projects()
                    if not projects:
                        print("\n[!] No projects found.")
                        continue

                    # Sub-menu Loop
                    while True:
                        print("\n" + "=" * 160)
                        print(
                            f"{'ID':<4} | {'Title':<30} | {'Guide':<15} | {'Batch':<6} | {'R1':<11} | {'R2':<11} | {'Final':<11} | {'Status'}"
                        )
                        print("-" * 160)
                        for p in projects:
                            status = "Completed" if p[8] else "Pending"
                            print(
                                f"{p[0]:<4} | {p[1]:<30} | {p[2]:<15} | {p[4]:<6} | {str(p[5]):<11} | {str(p[6]):<11} | {str(p[7]):<11} | {status}"
                            )
                        print("=" * 160)

                        print(
                            "\nVIEW OPTIONS: [s] Sort | [f] Filter | [r] Reset | [b] Back"
                        )
                        sub = input("Choice: ").lower().strip()
                        match sub:
                            case "s":
                                print(
                                    "\nSORT: 1.ID | 2.Batch | 3.Guide | 4.R1 | 5.R2 | 6.Final"
                                )
                                st = input("Select: ")
                                match st:
                                    case "1":
                                        projects.sort(key=lambda x: x[0])
                                    case "2":
                                        projects.sort(key=lambda x: x[4])
                                    case "3":
                                        projects.sort(key=lambda x: x[2])
                                    case "4":
                                        projects.sort(
                                            key=lambda x: (x[5] is None, x[5])
                                        )
                                    case "5":
                                        projects.sort(
                                            key=lambda x: (x[6] is None, x[6])
                                        )
                                    case "6":
                                        projects.sort(
                                            key=lambda x: (x[7] is None, x[7])
                                        )
                            case "f":
                                print("\nFILTER: 1.Batch | 2.Pending Only")
                                ft = input("Select: ")
                                match ft:
                                    case "1":
                                        bn = self.get_int_input("Batch: ")
                                        projects = list(
                                            filter(lambda x: x[4] == bn, projects)
                                        )
                                    case "2":
                                        projects = list(
                                            filter(lambda x: x[8] == False, projects)
                                        )
                            case "r":
                                projects = self.db.fetch_all_projects()
                            case "b":
                                break

                case "3":
                    term = input("Search Student: ").strip()
                    results = self.db.search_project(term)
                    if not results:
                        print("\n[!] No records found.")
                    else:
                        print("\n" + "=" * 190)
                        print(
                            f"{'ID':<4} | {'Title':<20} | {'Searched Student':<20} | {'Other Members':<25} | {'Guide':<15} | {'Status'}"
                        )
                        print("-" * 190)
                        for res in results:
                            all_students = [s.strip() for s in res[3].split(",")]
                            searched_name = next(
                                (s for s in all_students if term.lower() in s.lower()),
                                "Not Found",
                            )
                            others = [s for s in all_students if s != searched_name]
                            others_str = ", ".join(others) if others else "Solo"
                            status = "Completed" if res[8] else "Pending"
                            print(
                                f"{res[0]:<4} | {res[1]:<20} | {searched_name:<20} | {others_str:<25} | {res[2]:<15} | {status}"
                            )
                        print("=" * 190)

                case "4":
                    pid = self.get_int_input("Project ID: ")
                    u_title = self.get_optional_input("New Title")
                    u_guide = (
                        self.get_cleaned_guide("New Guide: ")
                        if input("Change Guide? (y/n): ").lower() == "y"
                        else None
                    )
                    u_batch = (
                        self.get_int_input("New Batch: ")
                        if input("Change Batch? (y/n): ").lower() == "y"
                        else None
                    )
                    raw_stat = input("Documentation Status (y/n/skip): ").lower()
                    u_status = (
                        True if raw_stat == "y" else False if raw_stat == "n" else None
                    )
                    self.db.update_project(
                        pid,
                        title=u_title,
                        guide=u_guide,
                        batch=u_batch,
                        status=u_status,
                    )

                case "5":
                    pid = self.get_int_input("Delete ID: ")
                    if input(f"Confirm Delete ID {pid}? (y/n): ").lower() == "y":
                        self.db.delete_project(pid)

                case "6":
                    print("Goodbye!")
                    break


if __name__ == "__main__":
    system = ProjectSystem()
    system.main_menu()
