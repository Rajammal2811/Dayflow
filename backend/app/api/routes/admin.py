from fastapi import APIRouter
router = APIRouter(prefix="/admin", tags=["Admin"])
@router.get("/health")
def admin_health(): return {"success": True, "message": "Admin API ready", "data": {}}
