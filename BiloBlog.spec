# -*- mode: python ; coding: utf-8 -*-
from PyInstaller.utils.hooks import collect_submodules

hiddenimports = ['config', 'config.settings', 'config.urls', 'config.wsgi', 'config.asgi', 'blog', 'blog.apps', 'blog.models', 'blog.admin', 'blog.urls', 'blog.views', 'blog.serializers', 'blog.permissions', 'blog.management.commands.seed_demo', 'blog.migrations.0001_initial', 'blog.migrations.0002_alter_category_options_alter_comment_options_and_more', 'users', 'users.apps', 'users.urls', 'users.views', 'users.serializers']
hiddenimports += collect_submodules('corsheaders')
hiddenimports += collect_submodules('rest_framework')
hiddenimports += collect_submodules('rest_framework_simplejwt')


a = Analysis(
    ['desktop_launcher.py'],
    pathex=['backend'],
    binaries=[],
    datas=[('frontend\\dist', 'frontend\\dist'), ('backend\\db.sqlite3', 'backend'), ('backend\\media', 'backend\\media')],
    hiddenimports=hiddenimports,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
    optimize=0,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='BiloBlog',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    console=True,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=True,
    upx_exclude=[],
    name='BiloBlog',
)
