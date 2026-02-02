from database import (
    register_project,
    fetch_all_projects,
    update_project,
    delete_project,
    search_project,
    ProjectData,
)
from typing import Optional


def get_int_input(user_input: str) -> int:
    while True:
        try:
            return int(input(user_input))
        except ValueError:
            print("Invalid input. Please enter a positive number.")


def get_optional_input(user_input: str) -> Optional[str]:
    val = input(f"{user_input} (or press Enter to skip): ").strip()
    return val if val else None


def get_cleaned_names(user_input: str) -> str:
    raw_input = input(user_input)
    names = [name.strip().replace(".", " ") for name in raw_input.split(",")]
    return ", ".join(names)


def get_cleaned_guide(user_input: str) -> str:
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


def main_menu():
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
                    "guide": get_cleaned_guide("Guide Name: "),
                    "students": get_cleaned_names(
                        "Student Names (separated by a comma ','): "
                    ),
                    "batch": get_int_input("Batch Number: "),
                    "r1": get_optional_input("Review 1 Date (YYYY-MM-DD): "),
                    "r2": get_optional_input("Review 2 Date (YYYY-MM-DD): "),
                    "final": get_optional_input("Final Review Date (YYYY-MM-DD): "),
                }
                register_project(data)

            case "2":
                projects = fetch_all_projects()
                if not projects:
                    print("\n[!] No projects found in the database.")
                    continue

                while True:
                    print("\n" + "=" * 160)
                    header = f"{'ID':<4} | {'Title':<30} | {'Guide':<15} | {'Batch':<6} | {'R1':<11} | {'R2':<11} | {'Final':<11} | {'Status'}"
                    print(header)
                    print("-" * 160)
                    for p in projects:
                        status = "Completed" if p[8] else "Pending"
                        print(
                            f"{p[0]:<4} | {p[1]:<30} | {p[2]:<15} | {p[4]:<6} | {str(p[5]):<11} | {str(p[6]):<11} | {str(p[7]):<11} | {status}"
                        )
                    print("=" * 160)

                    print(
                        "\nVIEW OPTIONS: [s] Sort | [f] Filter | [r] Reset View | [b] Back to Main Menu"
                    )
                    sub_choice = input("Select an option: ").lower().strip()

                    match sub_choice:
                        case "s":
                            print(
                                "\nSORT BY: 1. ID | 2. Batch | 3. Guide | 4. Review 1 Date | 5. Review 2 Date | 6. Final Review Date"
                            )
                            s_type = input("Choice: ")
                            match s_type:
                                case "1":
                                    projects.sort(key=lambda x: x[0])
                                case "2":
                                    projects.sort(key=lambda x: x[4])
                                case "3":
                                    projects.sort(key=lambda x: x[2])
                                case "4":
                                    projects.sort(key=lambda x: (x[5] is None, x[5]))
                                case "5":
                                    projects.sort(key=lambda x: (x[6] is None, x[6]))
                                case "6":
                                    projects.sort(key=lambda x: (x[7] is None, x[7]))
                                case _:
                                    print("Invalid sort choice.")

                        case "f":
                            print("\nFILTER BY: 1. Batch | 2. Status (Pending)")
                            f_type = input("Choice: ")
                            match f_type:
                                case "1":
                                    b_num = get_int_input(
                                        "Enter Batch Number to show: "
                                    )
                                    projects = list(
                                        filter(lambda x: x[4] == b_num, projects)
                                    )
                                case "2":
                                    projects = list(
                                        filter(lambda x: x[8] == False, projects)
                                    )
                                case _:
                                    print("Invalid filter choice.")

                        case "r":
                            projects = fetch_all_projects()
                            print("[!] View Reset.")

                        case "b":
                            break

                        case _:
                            print("Invalid option selected.")

            case "3":
                search_term = input("Enter student name to search: ").strip()
                results = search_project(search_term)
                if not results:
                    print("\n[!] No records found.")
                else:
                    print("\n" + "=" * 190)
                    header = f"{'ID':<4} | {'Title':<20} | {'Searched Student':<20} | {'Other Members':<25} | {'Guide':<15} | {'Batch':<6} | {'Status':<10} | {'Submitted'}"
                    print(header)
                    print("-" * 190)

                    for res in results:
                        all_students = [s.strip() for s in res[3].split(",")]

                        searched_name = "Not Found"
                        others = []

                        for s in all_students:
                            if search_term.lower() in s.lower():
                                searched_name = s
                            else:
                                others.append(s)

                        others_str = ", ".join(others) if others else "Solo Project"
                        status = "Completed" if res[8] else "Pending"
                        s_date = res[9] if res[9] else "---"
                        print(
                            f"{res[0]:<4} | {res[1]:<20} | {searched_name:<20} | {others_str:<25} | {res[2]:<15} | {res[4]:<6} | {status:<10} | {s_date}"
                        )
                    print("=" * 190)

            case "4":
                pid = get_int_input("Enter Project ID: ")
                print("(Press Enter to skip a field and keep current value)")

                u_title = input("New Title: ").strip() or None
                u_guide = get_cleaned_guide("New Guide Name: ").strip() or None

                raw_batch = input("New Batch Number: ").strip()
                u_batch = int(raw_batch) if raw_batch else None

                u_r1 = input("Newly fixed R1 Date (YYYY-MM-DD): ").strip() or None
                u_r2 = input("Newly fixed R2 Date (YYYY-MM-DD): ").strip() or None
                u_final = input("Newly fixed Final Date (YYYY-MM-DD): ").strip() or None

                raw_stat = input("Documentation Status (y/n/skip): ").lower().strip()
                u_status = (
                    True if raw_stat == "y" else False if raw_stat == "n" else None
                )

                update_project(
                    pid, u_title, u_guide, u_batch, u_r1, u_r2, u_final, u_status
                )

            case "5":
                pid = get_int_input("Enter Project ID to delete: ")
                confirm = input(
                    f"Are you sure you want to delete ID {pid}? (y/n): "
                ).lower()
                if confirm == "y":
                    delete_project(pid)

            case "6":
                print("Exiting application. Goodbye!")
                break

            case _:
                print("Invalid choice! Please select 1-6.")


if __name__ == "__main__":
    main_menu()
# main_menu()
