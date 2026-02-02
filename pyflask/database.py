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


class DatabaseManager:
    def __init__(self):
        self.host = os.getenv("DB_HOST")
        self.user = os.getenv("DB_USER")
        self.password = os.getenv("DB_PASSWORD")
        self.database = os.getenv("DB_NAME")

    def connect_db(self):
        try:
            conn = mysql.connector.connect(
                host=self.host,
                user=self.user,
                password=self.password,
                database=self.database,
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

    def register_project(self, data: ProjectData) -> None:
        conn = self.connect_db()
        if not conn:
            return
        try:
            with conn.cursor() as cursor:
                query = """
                INSERT INTO projects (title, guide_name, students, batch_number, review1_date, review2_date, final_review_date)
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

    def fetch_all_projects(self) -> List[tuple]:
        conn = self.connect_db()
        if not conn:
            return []
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM projects")
                return cursor.fetchall()
        finally:
            conn.close()

    def update_project(
        self,
        project_id: int,
        title=None,
        guide=None,
        batch=None,
        r1=None,
        r2=None,
        final=None,
        status=None,
    ) -> None:
        conn = self.connect_db()
        if not conn:
            return
        try:
            with conn.cursor() as cursor:
                new_sub_date = date.today() if status is True else None
                query = """
                    UPDATE projects 
                    SET title = COALESCE(%s, title),
                        guide_name = COALESCE(%s, guide_name),
                        batch_number = COALESCE(%s, batch_number),
                        review1_date = COALESCE(%s, review1_date),
                        review2_date = COALESCE(%s, review2_date),
                        final_review_date = COALESCE(%s, final_review_date),
                        is_documented = COALESCE(%s, is_documented),
                        submission_date = COALESCE(%s, submission_date)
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
                cursor.execute(query, values)
                conn.commit()
                print(f"Project {project_id} updated successfully.")
        finally:
            conn.close()

    def delete_project(self, project_id: int) -> None:
        conn = self.connect_db()
        if not conn:
            return
        try:
            with conn.cursor() as cursor:
                cursor.execute("DELETE FROM projects WHERE id = %s", (project_id,))
                conn.commit()
                print(f"Project {project_id} deleted successfully.")
        finally:
            conn.close()

    def search_project(self, student_name: str) -> List[tuple]:
        conn = self.connect_db()
        if not conn:
            return []
        try:
            with conn.cursor() as cursor:
                query = "SELECT * FROM projects WHERE students LIKE %s"
                cursor.execute(query, (f"%{student_name}%",))
                return cursor.fetchall()
        finally:
            conn.close()
