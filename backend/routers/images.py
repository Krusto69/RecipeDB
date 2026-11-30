import uuid
from pathlib import Path
import re
from fastapi import APIRouter, File, HTTPException, UploadFile, Response, status

router = APIRouter(prefix="/images", tags=["Images"])

BASE_DIR = Path(__file__).resolve().parent.parent
UPLOAD_DIR = BASE_DIR / "images" / "uploads"
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


@router.post("/")
async def upload_image(image: UploadFile = File(...)):
    allowed_types = ["image/jpeg", "image/png", "image/webp"]

    if image.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPEG, PNG and WebP images are allowed.",
        )
    extension = Path(image.filename).suffix.lower()
    filename = f"{uuid.uuid4()}{extension}"
    file_path = UPLOAD_DIR / filename
    image_data = await image.read(MAX_FILE_SIZE + 1)

    if len(image_data) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be smaller than 5 MB.",
        )

    with file_path.open("wb") as buffer:
        buffer.write(image_data)

    return {
        "filename": filename,
        "image_path": filename,
    }


@router.delete("/{filename}", status_code=status.HTTP_204_NO_CONTENT)
def delete_image(filename: str):
    if not re.fullmatch(r"[a-f0-9-]+\.(jpg|jpeg|png|webp)", filename):
        raise HTTPException(
            status_code=400,
            detail="Invalid filename.",
        )
    file_path = UPLOAD_DIR / filename

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Image not found.",
        )

    file_path.unlink()

    return Response(status_code=status.HTTP_204_NO_CONTENT)
