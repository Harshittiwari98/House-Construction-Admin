
from django.db import migrations


def map_users_to_roles(apps, schema_editor):

    User = apps.get_model('accounts', 'User')
    Role = apps.get_model('roles', 'Role')

    role_mapping = {
        'admin': 'Admin',
        'manager': 'Manager',
        'employee': 'Employee',
    }

    for old_role, role_name in role_mapping.items():

        role = Role.objects.get(name=role_name)

        User.objects.filter(
            role=old_role
        ).update(
            role_fk=role
        )


class Migration(migrations.Migration):

    dependencies = [
        ('accounts', '0003_user_role_fk'),
        ('roles', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(
            map_users_to_roles,
            migrations.RunPython.noop
        ),
    ]
