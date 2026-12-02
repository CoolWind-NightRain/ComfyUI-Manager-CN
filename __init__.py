"""ComfyUI-Manager 中文覆盖包（非入侵式）。

只注册一个前端扩展，不包含任何节点、不修改 ComfyUI-Manager 本体；
卸载本目录即可恢复英文。
"""

NODE_CLASS_MAPPINGS = {}
NODE_DISPLAY_NAME_MAPPINGS = {}

WEB_DIRECTORY = "./js"

__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS"]
