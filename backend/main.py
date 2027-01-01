import os
from contextlib import asynccontextmanager
from enum import Enum
from typing import Annotated

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Field, Relationship, Session, SQLModel, col, create_engine, select

# NOTE: NEVER write SQL as an f string. it WILL make sql injection possible
# NOTE: switched from pip to uv - do NOT use pip anymore - when switching machines do `uv sync`, to add a package do `uv add {package}` and to run the backend server do `uv run fastapi dev main.py`
load_dotenv()


class Role(str, Enum):
    USER = "user"
    ADMIN = "admin"
    EMPLOYEE = "employee"


# database
class Categories(SQLModel, table=True):
    # __tablename__ = "categories"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True)

    products: list["Products"] = Relationship(back_populates="category")


class Products(SQLModel, table=True):
    # __tablename__ = "products"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    price: float
    stock: int
    category_id: int = Field(foreign_key="categories.id")
    category: Categories = Relationship(back_populates="products")


class Users(SQLModel, table=True):
    # __tablename__ = "products"

    id: int = Field(default=None, primary_key=True)
    name: str
    surname: str
    address: str
    email: str = Field(unique=True)
    phone: int = Field(unique=True)
    passwordHash: str
    role: Role = Field(default=Role.USER)


db_url = os.getenv("DATABASE_URL", "url not found in .env :(")
db_connection_args = {}
db_engine = create_engine(db_url, connect_args=db_connection_args)


def create_db_and_tables():
    SQLModel.metadata.create_all(db_engine)


def get_session():
    with Session(db_engine) as session:
        yield session


SessionDep = Annotated[Session, Depends(get_session)]


# backend


class UsersResponse(SQLModel):
    id: int
    name: str
    surname: str
    address: str
    email: str
    phone: int
    passwordHash: str
    role: Role


class CategoriesResponse(SQLModel):
    id: int
    name: str


class ProductsResponse(SQLModel):
    id: int
    name: str
    price: float
    stock: int
    category: CategoriesResponse


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api")
def root():
    return {"message": "Hello World"}


@app.get("/api/products", response_model=list[ProductsResponse])
def get_products(session: SessionDep, category: list[str] | None = Query(default=None)):

    if category is None:
        statment = select(Products)
    else:
        statment = (
            select(Products).join(Categories).where(col(Categories.name).in_(category))
        )

    return session.exec(statment).all()


@app.get("/api/products/{product_id}", response_model=ProductsResponse)
def get_product_by_id(session: SessionDep, product_id: int):
    # statment = select(Products).join(Categories).where(col(Products.id) == product_id)
    selected_product = session.get(Products, product_id)
    if selected_product == None:
        raise HTTPException(status_code=404, detail="Item not found")
    return selected_product


@app.get("/api/categories")
def get_categories(session: SessionDep):
    return session.exec(select(Categories)).all()
