import os
import mysql.connector
from mysql.connector import errorcode
from typing import TypedDict, List, Optional
from dotenv import load_dotenv
from datetime import date

load_dotenv()


class ProjectData(TypedDict):
    title: str
    guide: str
    students: str
    batch: int
    r1: Optional[str]
    r2: Optional[str]
    final: Optional[str]


def connect_db():
    try:
        conn = mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME"),
        )
        return conn
    except mysql.connector.Error as err:
        if err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
            print("Auth Error: Check your username or password.")
        elif err.errno == errorcode.ER_BAD_DB_ERROR:
            print("Database Error: The database does not exist.")
        else:
            print(f"Connection Error: {err}")
        return None


def register_project(data: ProjectData) -> None:
    conn = connect_db()
    if not conn:
        return
    try:
        with conn.cursor() as cursor:
            query = """
            INSERT INTO projects (title, guide_name, students, batch_number,review1_date, review2_date, final_review_date)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """
            values = (
                data["title"],
                data["guide"],
                data["students"],
                data["batch"],
                data["r1"],
                data["r2"],
                data["final"],
            )
            cursor.execute(query, values)
            conn.commit()
            print("\nProject Registered Successfully!")
    except mysql.connector.Error as err:
        print(f"Insert Error: {err}")
    finally:
        conn.close()


def fetch_all_projects() -> List[tuple]:
    conn = connect_db()
    if not conn:
        return []
    try:
        with conn.cursor() as cursor:
            cursor.execute("SELECT * FROM projects")
            return cursor.fetchall()
    finally:
        conn.close()


def update_project(
    project_id: int,
    title: Optional[str] = None,
    guide: Optional[str] = None,
    batch: Optional[int] = None,
    r1: Optional[str] = None,
    r2: Optional[str] = None,
    final: Optional[str] = None,
    status: Optional[bool] = None,
) -> None:
    conn = connect_db()
    if not conn:
        return
    try:
        with conn.cursor() as cursor:
            new_sub_date = date.today() if status is True else None

            if status is not None:
                query = """
                    UPDATE projects 
                    SET title = COALESCE(%s, title),
                        guide_name = COALESCE(%s, guide_name),
                        batch_number = COALESCE(%s, batch_number),
                        review1_date = COALESCE(%s, review1_date),
                        review2_date = COALESCE(%s, review2_date),
                        final_review_date = COALESCE(%s, final_review_date),
                        is_documented = %s,
                        submission_date = %s
                    WHERE id = %s
                """
                values = (
                    title,
                    guide,
                    batch,
                    r1,
                    r2,
                    final,
                    status,
                    new_sub_date,
                    project_id,
                )
            else:
                query = """
                    UPDATE projects 
                    SET title = COALESCE(%s, title),
                        guide_name = COALESCE(%s, guide_name),
                        batch_number = COALESCE(%s, batch_number),
                        review1_date = COALESCE(%s, review1_date),
                        review2_date = COALESCE(%s, review2_date),
                        final_review_date = COALESCE(%s, final_review_date)
                    WHERE id = %s
                """
                values = (title, guide, batch, r1, r2, final, project_id)

            cursor.execute(query, values)
            conn.commit()
            if cursor.rowcount > 0:
                print(f"Project {project_id} updated successfully.")
            else:
                print(f"No project found with ID {project_id}.")
    finally:
        conn.close()


def delete_project(project_id: int) -> None:
    conn = connect_db()
    if not conn:
        return
    try:
        with conn.cursor() as cursor:
            cursor.execute("DELETE FROM projects WHERE id = %s", (project_id,))
            conn.commit()
            if cursor.rowcount > 0:
                print(f"Project {project_id} deleted successfully.")
            else:
                print(f"No project found with ID {project_id}.")
    finally:
        conn.close()


def search_project(student_name: str) -> List[tuple]:
    conn = connect_db()
    if not conn:
        return []
    try:
        with conn.cursor() as cursor:
            query = "SELECT * FROM projects WHERE students LIKE %s"
            cursor.execute(query, (f"%{student_name}%",))
            print(cursor)
            return cursor.fetchall()
    finally:
        conn.close()
